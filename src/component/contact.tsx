import './contact.css'

export default function Contact() {
  return (
    <section className="contact-page py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10">
            <div className="card shadow-sm">
              <div className="card-body p-4 p-md-5">
                <h1 className="h3 fw-bold mb-2">Contact</h1>
                <p className="text-secondary mb-4">Une question, une suggestion ou un partenariat ? Envoyez-nous un message, nous vous répondrons rapidement.</p>

                <div className="row g-3 g-md-4">
                  <div className="col-12 col-md-6">
                    <label htmlFor="name" className="form-label fw-semibold">Nom complet</label>
                    <input id="name" name="name" type="text" className="form-control" placeholder="Votre nom" required />
                  </div>
                  <div className="col-12 col-md-6">
                    <label htmlFor="email" className="form-label fw-semibold">Email</label>
                    <input id="email" name="email" type="email" className="form-control" placeholder="vous@exemple.com" required />
                  </div>
                  <div className="col-12">
                    <label htmlFor="subject" className="form-label fw-semibold">Sujet</label>
                    <input id="subject" name="subject" type="text" className="form-control" placeholder="Sujet de votre message" />
                  </div>
                  <div className="col-12">
                    <label htmlFor="message" className="form-label fw-semibold">Message</label>
                    <textarea id="message" name="message" className="form-control" rows={5} placeholder="Écrivez votre message ici" required />
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center mt-4">
                  <button type="button" className="btn btn-primary px-4 fw-bold">Envoyer</button>
                  <div className="contact-info text-secondary">
                    <div><span className="me-2">📧</span> <a href="mailto:jobfusion@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>jobfusion@gmail.com</a></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
