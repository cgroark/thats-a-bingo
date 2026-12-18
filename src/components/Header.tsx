type HeaderProps = {
  title: string;
}

function Header({title}: HeaderProps) {
  return (
    <h1 className="text-5xl font-display font-bold text-white mb-4 p-5 text-center bg-primary w-full border-[5px] border-background rounded-xl">
          {title}
    </h1>
  )
}

export default Header;