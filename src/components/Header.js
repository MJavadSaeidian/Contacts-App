import style from "./Header.module.css"

function Header() {
  return (
    <div className={style.conteiner}>
        <h1>Contact App</h1>
        <p><a href="#">Manage your contacts.</a> | Easy and smart contact management in one place </p>
    </div>
  )
}

export default Header