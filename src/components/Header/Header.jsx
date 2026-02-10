import css from "./Header.module.css"

export default function Header({titulo = "amo ess curso"}) {
    return (
        <header>
            <h1>{titulo}</h1>

            <nav className={css}>
                <a href="#">Catálogo</a>
                <a href="#">Lançamentos</a>
                <a href="#">Mais vendidos</a>
            </nav>
        </header>

    )
}