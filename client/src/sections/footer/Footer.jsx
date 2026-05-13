import React from 'react'
import { Link } from 'react-router-dom'
import { MAIN_ROUTE, MENU_ROUTE, POLITICK_ROUTE} from '../../router/path'

const Footer = () => {
  return (
    <>
     <footer className="footer">
            <div className="footer__content">
                <div className="footer__info">
                    <img src="/img/logo.svg" alt=""/>
                    <p className="desc desc_sm">
                        Таким образом постоянный количественный 
                        рост и сфера нашей активности играет 
                        важную роль в формировании существенных 
                        финансовых
                    </p>
                </div>
                <ul className="footer__list">
                    <h3 className="title title_md-sm">
                        Страницы
                    </h3>
                    <li className="footer-list__item"><Link to={MAIN_ROUTE} className="desc desc_sm">Главное</Link></li>
                    <li className="footer-list__item"><Link to={MENU_ROUTE} className="desc desc_sm">Меню</Link></li>
                    <li className="footer-list__item"><Link to={POLITICK_ROUTE} className="desc desc_sm">Политика обработки персональны данных</Link></li>
                </ul>
                <div className="foote__contacts">
                    <h3 className="title title_md-sm">
                        Контакты
                    </h3>
                    <div className="footer__container">
                        <p className="desc desc_sm">
                            Пн-Вс 10:00 - 21:00
                        </p>
                        <a href="tel:88888888888" className="desc desc_sm">
                            тел. 8 (888) 888-88-88
                        </a>
                        <p className="desc desc_sm">
                            улица Баумана, 35А
                        </p>
                    </div>
                    <div className='footer__map' style={{position:"relative", overflow:"hidden"}}>
                        <iframe 
                        src="https://yandex.ru/map-widget/v1/?display-text=%D0%91%D1%8B%D1%81%D1%82%D1%80%D0%BE%D0%B5%20%D0%BF%D0%B8%D1%82%D0%B0%D0%BD%D0%B8%D0%B5&ll=39.742385%2C47.234423&mode=search&sctx=ZAAAAAgBEAAaKAoSCb6DnziA4kNAEZSl1vuNoEdAEhIJo87cQ8L30T8RWJHRAUnYwT8iBgABAgMEBSgKOABA0YgGSAFqAnJ1nQHNzMw9oAEAqAEAvQEEofY5wgGRAfWWlojEAvjGk8MGgv%2F04MAG6YP1nc0EtO%2FU5sEEw8ywl8AFzNKB7rUGt7urgJwF3PGXxpQB5d%2FyrfABg6Lly%2BAE85Hk68oFlav6hRL6%2Bu6PigfGruGngQP6hNqQiwXy2KzvowLS54fu%2FAWPkvCXpQSbhsqJQNbsvpfxA8n2q8yNAq2eq80Ox7eOlAS2iuTS2QaCAhsoKGNhdGVnb3J5X2lkOigxODQxMDYzODYpKSmKAgkxODQxMDYzODaSAgCaAgxkZXNrdG9wLW1hcHOqAjEyMTQ3MTA5OTYzNjgsMjk2NjA5MTY0NSwxMDk1MDgxMTkxOTQsMTQ3NDUxMzQ1Mzcy2gIoChIJhur%2Ff5DgQ0ARJry8EJygR0ASEgkA22UiGTDCPxEAXoTnrdOxP%2BCAQ%3D%3D&sll=39.742385%2C47.234423&sspn=0.044113%2C0.021914&text=%7B%22text%22%3A%22%D0%91%D1%8B%D1%81%D1%82%D1%80%D0%BE%D0%B5%20%D0%BF%D0%B8%D1%82%D0%B0%D0%BD%D0%B8%D0%B5%22%2C%22what%22%3A%5B%7B%22attr_name%22%3A%22category_id%22%2C%22attr_values%22%3A%5B%22184106386%22%5D%7D%5D%7D&z=14.84" 
                        width="560" 
                        height="400" 
                        frameBorder="1" 
                        allowFullScreen={true} 
                        style={{position:"relative"}}
                        ></iframe>
                    </div>
                </div>
            </div>
        </footer>
        <div className="coopirite">
            <p className="desc desc_md">
                Бургерпур © 2025 год. Все права защищены 
            </p>
        </div>
    </>
  )
}

export default Footer
