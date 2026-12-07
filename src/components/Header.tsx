type HeaderProps = {
  title: string;
}

function Header({title}: HeaderProps) {
  return (
    <h1 className="text-5xl font-display font-bold text-white mb-7 mt-3 text-center">
          {title}
    </h1>
  )
}

export default Header;