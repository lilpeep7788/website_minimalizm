import { useId, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { contacts } from '../data/siteData'

export function ContactCTA() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const formId = useId()

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <section className="contact section" id="contact" aria-labelledby="contact-title">
      <div className="contact-copy">
        <p className="eyebrow">Начать разговор</p>
        <h2 id="contact-title">Есть участок<br />или идея дома?</h2>
        <p>Расскажите нам о будущем проекте, и мы предложим подходящий следующий шаг.</p>
      </div>
      <div className="contact-form-wrap">
        <form className="contact-form" onSubmit={handleSubmit} aria-describedby={isSubmitted ? `${formId}-success` : undefined}>
          <label>
            <span>Имя</span>
            <input name="name" type="text" autoComplete="name" placeholder="Как к вам обращаться" required />
          </label>
          <label>
            <span>Телефон</span>
            <input name="phone" type="tel" autoComplete="tel" placeholder="+7 000 000 00 00" required />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" placeholder="name@example.com" required />
          </label>
          <button className="primary-button" type="submit">Обсудить проект <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.25} /></button>
          {isSubmitted ? <p className="form-success" id={`${formId}-success`} role="status">Спасибо. Мы получили ваши контакты и скоро свяжемся с вами.</p> : null}
        </form>
        <div className="contact-list" aria-label="Контактные данные">
          {contacts.map((contact) => (
            <a key={contact.label} href={contact.href}>
              <span>{contact.label}</span><strong>{contact.value}</strong>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
