
import { FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa6'
import Styles from './_Footer.module.scss'

const Footer = () => {
    return (
        <footer className={Styles.footer}>
            <div className={Styles.fWrapper}>
                <div className={Styles.footerTop}>
                    <div>
                        <div className={Styles.fLogo}>Syntax<span>Seeder</span></div>
                        <p className={Styles.fDesc}>A free and Pro e-learning platform for developers at every stage.</p>
                        <div className={Styles.fSocials}>
                           
                            <div className={Styles.fSocial}>
                                <FaInstagram className={Styles.icon}/>
                            </div>
                            <div className={Styles.fSocial}>
                                <FaLinkedin className={Styles.icon}/>
                            </div>
                            <div className={Styles.fSocial}>
                                <FaYoutube className={Styles.icon}/>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.footerCol}>
                        <h4>Learn</h4>
                        <ul>
                            <li><a href="#">Frontend track</a></li>
                            <li><a href="#">Backend track</a></li>
                            <li><a href="#">Roadmap</a></li>
                            <li><a href="#">Cheatsheets</a></li>
                            <li><a href="#">Pricing <span>Pro</span></a></li>
                            <li><a href="#">Pro features</a></li>
                        </ul>
                    </div>
                    <div className={Styles.footerCol}>
                        <h4>Community</h4>
                        <ul>
                            <li><a href="#">Forum</a></li>
                            <li><a href="#">Discord</a></li>
                            <li><a href="#">Blog</a></li>
                            <li><a href="#">Newsletter</a></li>
                        </ul>
                    </div>
                    <div className={Styles.footerCol}>
                        <h4>Company</h4>
                        <ul>
                            <li><a href="#">About</a></li>
                            <li><a href="#">Contact</a></li>
                            <li><a href="#">Privacy policy</a></li>
                            <li><a href="#">Terms</a></li>
                            <li><a href="#">Refund policy</a></li>
                        </ul>
                    </div>
                </div>
                <div className={Styles.footerBottom}>
                    <p>&copy; {new Date().getFullYear()} Syntax Seeder. Made with care for learners everywhere.</p>
                    <div className={Styles.footerBottomLinks}><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Cookies</a></div>
                </div>
            </div>
        </footer>
    )
}

export default Footer