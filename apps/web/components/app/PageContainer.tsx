type PageContainerProps = {
  title?: string;
  subtitle?: string;
  extra?: React.ReactNode;
  children: React.ReactNode;
};

export function PageContainer({ title, subtitle, extra, children }: PageContainerProps) {
  return (
    <div className="invitee-page">
      {(title || extra) && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
          <div>
            {title && <h1 className="invitee-page-title">{title}</h1>}
            {subtitle && <p className="invitee-page-subtitle">{subtitle}</p>}
          </div>
          {extra}
        </div>
      )}
      {children}
    </div>
  );
}
