type HeaderProps = {
  title: string;
}

function Header({title}: HeaderProps) {
  return (
    <h1 className="text-4xl font-bold text-white mb-5">
          {title}
    </h1>
  )
}

export default Header;