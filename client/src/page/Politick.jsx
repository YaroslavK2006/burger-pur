import React from 'react'

const Politick = () => {
  return (
    <div className="content">
      <div className="wrap">

        <h1 className="title title_lg title_center" style={{ marginBottom: "30px" }}>
          Политика обработки персональных данных
        </h1>

        <p className="desc desc_md" style={{ marginBottom: "20px" }}>
          Настоящая Политика обработки персональных данных (далее — «Политика») определяет порядок обработки 
          и защиты персональных данных пользователей сайта (далее — «Пользователь»), в соответствии с 
          Федеральным законом РФ №152-ФЗ «О персональных данных».
        </p>

        <h2 className="title title_md" style={{ marginTop: "25px" }}>1. Какие данные мы собираем</h2>
        <p className="desc desc_sm">
          Мы собираем только те данные, которые необходимы для оформления заказа, работы личного кабинета 
          и корректной работы сервиса:
        </p>

        <ul className="desc desc_sm" style={{ marginTop: "10px", marginBottom: "10px" }}>
          <li>— Имя и фамилия</li>
          <li>— Телефон</li>
          <li>— Email</li>
          <li>— Адрес доставки</li>
          <li>— Данные заказов (товары, количество, итоговая стоимость)</li>
          <li>— Данные корзины</li>
          <li>— Cookie и сессионные данные для авторизации</li>
        </ul>

        <p className="desc desc_sm">
          Если Пользователь не авторизован — данные временного покупателя также сохраняются для оформления заказа.
        </p>

        <h2 className="title title_md" style={{ marginTop: "25px" }}>2. Цели обработки данных</h2>
        <ul className="desc desc_sm" style={{ marginTop: "10px" }}>
          <li>— оформление и обработка заказов;</li>
          <li>— предоставление доступа к личному кабинету;</li>
          <li>— отображение истории заказов;</li>
          <li>— связь с Пользователем по вопросам заказа;</li>
          <li>— корректная работа корзины и сохранение её состояния;</li>
          <li>— улучшение качества обслуживания.</li>
        </ul>

        <h2 className="title title_md" style={{ marginTop: "25px" }}>3. Хранение данных</h2>
        <p className="desc desc_sm">
          Все персональные данные хранятся на защищённых серверах.
        </p>

        <p className="desc desc_sm" style={{ marginTop: "10px" }}>
          Данные временных покупателей (неавторизованных) хранятся **10 дней**, после чего автоматически удаляются.
        </p>

        <p className="desc desc_sm" style={{ marginTop: "10px" }}>
          Данные авторизованных пользователей хранятся в соответствии с законодательством и необходимостью выполнения заказов.
        </p>

        <h2 className="title title_md" style={{ marginTop: "25px" }}>4. Передача данных третьим лицам</h2>
        <p className="desc desc_sm">
          Мы не передаём персональные данные третьим лицам, за исключением случаев:
        </p>
        <ul className="desc desc_sm" style={{ marginTop: "10px" }}>
          <li>— выполнения требований законодательства;</li>
          <li>— передачи данных службам доставки для выполнения заказа;</li>
          <li>— обработки платежей банками или платёжными системами.</li>
        </ul>

        <h2 className="title title_md" style={{ marginTop: "25px" }}>5. Использование cookie</h2>
        <p className="desc desc_sm">
          Мы используем cookie для:
        </p>

        <ul className="desc desc_sm" style={{ marginTop: "10px" }}>
          <li>— авторизации пользователя;</li>
          <li>— хранения данных корзины;</li>
          <li>— работы функционала заказов.</li>
        </ul>

        <h2 className="title title_md" style={{ marginTop: "25px" }}>6. Права пользователя</h2>
        <p className="desc desc_sm">Пользователь имеет право:</p>

        <ul className="desc desc_sm" style={{ marginTop: "10px" }}>
          <li>— запросить уточнение своих данных;</li>
          <li>— запросить удаление временных данных раньше срока;</li>
          <li>— отозвать своё согласие на обработку данных;</li>
          <li>— получить информацию о том, какие данные хранятся;</li>
          <li>— изменить контактные данные в личном кабинете.</li>
        </ul>

        <h2 className="title title_md" style={{ marginTop: "25px" }}>7. Защита данных</h2>
        <p className="desc desc_sm">
          Мы принимаем все необходимые технические меры для защиты данных Пользователя от утечки, кражи,
          несанкционированного доступа и иных угроз.
        </p>

        <h2 className="title title_md" style={{ marginTop: "25px" }}>8. Контакты</h2>
        <p className="desc desc_sm">
          Для вопросов по обработке персональных данных Пользователь может обратиться по контактам,
          указанным на сайте в разделе «Контакты».
        </p>

      </div>
    </div>
  )
}

export default Politick
