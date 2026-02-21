import Link from 'next/link';

export default function Header() {
    return (
        <header>
            <div className="container agile-banner_nav">
                <nav className="navbar navbar-expand-lg navbar-light bg-light">
                    <div className="logo">
                        <img src="/images/logo.jpg" alt="iris build engineering - ремонт на покриви" />
                    </div>
                    <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse justify-content-center" id="navbarSupportedContent">
                        <ul className="navbar-nav ml-auto">
                            <li className="nav-item active">
                                <Link className="nav-link" href="/">НАЧАЛО <span className="sr-only">(current)</span></Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" href="/remont">КОИ СМЕ НИЕ</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" href="/ceni">ЦЕНИ</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" href="/galeria">ГАЛЕРИЯ</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" href="/kontakti">КОНТАКТИ</Link>
                            </li>
                        </ul>
                    </div>
                </nav>
            </div>
        </header>
    );
}
