const themes = [
  { id: "light", label: "Light" },
  { id: "carbon", label: "Carbon" },
] as const;

export function ThemeSwitcher() {
  return (
    <div className="theme-switcher" aria-label="Choose visual theme">
      <span className="theme-label">Theme</span>
      <div className="theme-options">
        {themes.map((theme) => (
          <a
            className={`theme-swatch theme-${theme.id}`}
            href={`?theme=${theme.id}`}
            aria-label={`Use ${theme.label} theme`}
            title={`${theme.label} theme`}
            key={theme.id}
          ><span aria-hidden="true" /></a>
        ))}
      </div>
    </div>
  );
}
