import {Link} from "react-router-dom";

function HomeScreen() {
    return(
        <>
            <h3>Bienvenue sur l'application d'apprentissage des kana japonais !</h3>
            <p>Mémorisez d'abord vos kana avec l'onglet <Link to="/study" className="app-navbar-link">Réviser</Link> en les lisant autant de fois que vous le voulez, puis testez vos connaissances à l'aide de l'onglet <Link to="/quiz" className="app-navbar-link">Quiz</Link>.  Tentez de battre votre record personnel en Quiz à chaque tentative afin de vous surpasser et de devenir un vrai japonais.</p>
        </>
    )
}

export default HomeScreen