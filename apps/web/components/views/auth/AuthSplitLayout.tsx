// Editorial split-screen per invitee_login_editorial_split_variant:
// left photo/editorial panel, right centered form.
export default function AuthSplitLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <aside className="hidden lg:flex relative bg-primary items-end p-12 overflow-hidden">
        <div
          className="absolute inset-0 opacity-25 bg-cover bg-center"
          style={{ backgroundImage: "url(/wedding_invite.png)" }}
          aria-hidden
        />
        <blockquote className="relative font-serif text-3xl leading-snug text-white/95 max-w-md">
          “Every celebration begins with a beautiful invitation.”
        </blockquote>
      </aside>
      <main className="flex items-center justify-center px-6 py-16">{children}</main>
    </div>
  );
}
