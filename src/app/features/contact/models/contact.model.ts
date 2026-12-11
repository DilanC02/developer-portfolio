export interface ContactProfile {
  readonly name: string;
  readonly email: string | null;
  readonly githubUrl: string;
  readonly githubUsername: string;
  readonly linkedinUrl: string | null;
  readonly cvUrl: string | null;
  readonly availability: string;
}

export interface ContactMessage {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}
