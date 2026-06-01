interface Props { visible: boolean }

export default function ScreenSquad({ visible }: Props) {
  return (
    <div
      className={["absolute inset-0 overflow-y-auto", visible ? "block" : "hidden"].join(" ")}
      style={{ paddingBottom: "var(--nav-h)" }}
    >
      <div className="max-w-[720px] mx-auto px-4 py-10 flex flex-col items-center gap-4 text-[var(--muted)]">
        <span className="text-[48px]">⚽</span>
        <p className="font-['Bebas_Neue'] text-[24px] tracking-[3px]">SQUAD BUILDER</p>
        <p className="font-['Barlow_Condensed'] text-[13px] tracking-[1px]">Coming soon — pitch UI in progress</p>
      </div>
    </div>
  );
}
