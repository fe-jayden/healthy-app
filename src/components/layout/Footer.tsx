export default function Footer() {
  return (
    <footer className="relative w-full h-32 mx-auto bg-[#414141] flex-center">
      <nav className="relative w-full max-w-[1280px] h-full flex items-center gap-x-[86px]">
        {[
          { label: "会員登録", href: "#" },
          { label: "運営会社", href: "#" },
          { label: "利用規約", href: "#" },
          { label: "個人情報の取扱について", href: "#" },
          { label: "特定商取引法に基づく表記", href: "#" },
          { label: "お問い合わせ", href: "#" }
        ].map((item, idx) => (
          <a
            key={idx}
            href={item.href}
            className="text-white font-light text-[11px] leading-[16px] tracking-[0.03px] hover:opacity-80 transition-opacity"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}

