// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/integrations/artist-submit/route";

// Server-side validation of the Submit Music route (bug sheet 01/12, bugs
// 3/4/5). SendGrid is mocked, so no real emails are sent.
const { send } = vi.hoisted(() => ({ send: vi.fn() }));
vi.mock("@/lib/email", () => ({
  getSendGridConfig: () => ({
    fromEmail: "from@example.com",
    toEmail: "ar@example.com",
  }),
  describeSendGridError: (error: unknown) => error,
  escapeHtml: (value: string) => value,
  sgMail: { send },
}));

const REQUIRED = {
  fullName: "Ayesha Khan",
  artistName: "Test Artist",
  email: "ayesha@example.com",
  phone: "+92 300 1234567",
  city: "Lahore",
  bio: "Rock from Lahore.",
};

function submit(
  overrides: Record<string, string> = {},
  genres: string[] = ["pop"],
) {
  const body = new FormData();
  for (const [key, value] of Object.entries({ ...REQUIRED, ...overrides })) {
    body.set(key, value);
  }
  for (const genre of genres) body.append("genre", genre);
  return POST(
    new Request("http://localhost/api/integrations/artist-submit", {
      method: "POST",
      body,
    }),
  );
}

// The internal A&R notification is the first send.
const notificationText = () => send.mock.calls[0][0].text as string;

describe("POST /api/integrations/artist-submit", () => {
  beforeEach(() => {
    send.mockReset();
    send.mockResolvedValue([{ statusCode: 202 }]);
  });

  it("accepts the genre picker's values (lowercase Spotify genre ids)", async () => {
    const res = await submit({}, ["pop", "r-n-b", "pakistani hip hop"]);
    expect(res.status).toBe(200);
    expect(notificationText()).toContain(
      "Genre: pop, r-n-b, pakistani hip hop",
    );
  });

  it("still requires at least one genre", async () => {
    const res = await submit({}, []);
    expect(res.status).toBe(400);
  });

  it("accepts a submission with every link field left empty (bug 3)", async () => {
    const res = await submit({
      instagram: "",
      youtube: "",
      spotify: "",
      musicLink: "",
    });
    expect(res.status).toBe(200);
    expect(notificationText()).not.toContain("Other links:");
  });

  it("validates a link only when one is entered (bug 3)", async () => {
    for (const field of ["instagram", "youtube", "spotify", "musicLink"]) {
      const res = await submit({ [field]: "http://example.com/me" });
      expect(res.status, field).toBe(400);
      expect((await res.json()).error).toBe("Add a valid https:// link.");
    }
    expect(send).not.toHaveBeenCalled();
  });

  it("lists other links in the A&R email (bug 1)", async () => {
    const res = await submit({ musicLink: "https://soundcloud.com/test" });
    expect(res.status).toBe(200);
    expect(notificationText()).toContain(
      "Other links: https://soundcloud.com/test",
    );
  });

  it("requires every field the form marks with an asterisk (bug 4)", async () => {
    for (const field of Object.keys(REQUIRED)) {
      const res = await submit({ [field]: "  " });
      expect(res.status, field).toBe(400);
    }
    expect(send).not.toHaveBeenCalled();
  });

  it("rejects a bio over 100 characters (bug 5)", async () => {
    const res = await submit({ bio: "a".repeat(101) });
    expect(res.status).toBe(400);
    expect((await res.json()).error).toBe("Maximum 100 characters allowed.");
    expect(send).not.toHaveBeenCalled();
  });

  it("accepts a bio of exactly 100 characters (bug 5)", async () => {
    const res = await submit({ bio: "a".repeat(100) });
    expect(res.status).toBe(200);
  });

  it("counts a line break as one character, like the textarea does (bug 5)", async () => {
    // Browsers send textarea line breaks as CRLF; the textarea's own
    // maxlength counts each as one character.
    const res = await submit({ bio: `${"a".repeat(49)}\r\n${"b".repeat(50)}` });
    expect(res.status).toBe(200);
  });
});
