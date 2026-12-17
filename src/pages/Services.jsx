import { useState } from "react";
import { Container, Modal } from "react-bootstrap";
import { FaPhone } from "react-icons/fa";
import Reveal from "../components/Reveal";
import { contactPhone, socialLinks } from "../Data/contact";

const services = [
  {
    id: "product-photography",
    title: "product photography",
    subtitle: "عکاسی محصول با پس زمینه ساده و نورپردازی استاندارد",
  },
  { id: "portrait", title: "portrait" },
  { id: "album", title: "Album" },
];

const productPrices = [
  { name: "cosmetics", price: "۵۰۰ هزار تومان" },
  { name: "Accessories", price: "۴۰۰ هزار تومان" },
  { name: "Food & Beverage", price: "۵۰۰ هزار تومان" },
  { name: "Clothing", price: "۴۰۰ هزار تومان" },
];

const albumTypes = [
  { name: "Maternity", description: "بارداری" },
  { name: "Newborn & Kids", description: "نوزاد و کودک" },
  { name: "Birthday", description: "تولد" },
  { name: "Family & Portrait", description: "خانوادگی و پرتره" },
  { name: "Graduation", description: "فارغ‌التحصیلی" },
  { name: "Anniversary", description: "سالگرد ازدواج و مناسبت‌های خاص" },
];

function ProductDetails() {
  return (
    <div className="service-detail">
      <div className="service-price-list">
        {productPrices.map((item) => (
          <div className="service-price-row" key={item.name}>
            <span>{item.name}</span>
            <strong dir="rtl">{item.price}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

function PortraitDetails() {
  return (
    <div className="service-detail">
      <div className="package-grid">
        <section className="package-card" dir="rtl">
          <h4>پکیج اول</h4>
          <p><strong>قیمت:</strong> ۲٬۰۰۰٬۰۰۰ تومان</p>
          <ul>
            <li>تعداد عکس تحویلی: ۵ عکس ادیت شده</li>
            <li>عکاسی در یک لوکیشن</li>
            <li>ادیت رنگ و نور و روتوش طبیعی</li>
          </ul>
        </section>
        <section className="package-card" dir="rtl">
          <h4>پکیج دوم</h4>
          <p><strong>قیمت:</strong> ۳٬۰۰۰٬۰۰۰ تومان</p>
          <ul>
            <li>تعداد عکس تحویلی: ۱۰ عکس ادیت شده</li>
            <li>عکاسی در یک لوکیشن</li>
            <li>ادیت رنگ و نور و روتوش</li>
          </ul>
        </section>
      </div>
      <div className="service-notes" dir="rtl">
        <p>هر فایل بیشتر از ۱۰ عدد، مبلغ ۳۰۰ هزار تومان به پکیج ۱۰ عددی اضافه می‌شود.</p>
        <p>پکیج‌ها شامل فایل‌های خام عکس‌ها نمی‌شوند.</p>
        <p>در صورت تمایل، تمام فایل‌های خام با هزینه مجزا تقدیم می‌شوند.</p>
      </div>
    </div>
  );
}

function AlbumDetails() {
  return (
    <div className="service-detail">
      <div className="album-type-grid">
        {albumTypes.map((item) => (
          <div className="album-type" key={item.name}>
            <strong>{item.name}</strong>
            <span dir="rtl">{item.description}</span>
          </div>
        ))}
      </div>
      <div className="service-notes album-prices" dir="rtl">
        <p>نوع طراحی ساده و مینیمال: قیمت هر صفحه ۱۲۰ هزار تومان</p>
        <p>نوع طراحی ژورنالی و خلاقانه: قیمت هر صفحه ۱۸۰ هزار تومان</p>
      </div>
    </div>
  );
}

const detailsByService = {
  "product-photography": ProductDetails,
  portrait: PortraitDetails,
  album: AlbumDetails,
};

export default function Services() {
  const [openService, setOpenService] = useState(null);
  const [orderService, setOrderService] = useState(null);

  return (
    <Container className="page">
      <Reveal className="page-head">
        <p className="eyebrow">04 — Services</p>
        <h2 className="section-title">Services &amp; Pricing<span className="dot">.</span></h2>
        <p>Explore the photography services and pricing.</p>
      </Reveal>

      <div className="service-list">
        {services.map((service, index) => {
          const isOpen = openService === service.id;
          const Details = detailsByService[service.id];
          const panelId = `${service.id}-details`;

          return (
            <Reveal key={service.id} delay={index * 0.06}>
              <section className={`service-accordion${isOpen ? " is-open" : ""}`}>
                <h3 className="service-accordion-heading" id={`${service.id}-heading`}>
                  <button
                    className="service-toggle"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenService(isOpen ? null : service.id)}
                  >
                    <span className="s-num">{String(index + 1).padStart(2, "0")}</span>
                    <span className="service-title-group">
                      <span className="service-title">{service.title}</span>
                      {isOpen && service.subtitle && (
                        <span className="service-subtitle" dir="rtl">{service.subtitle}</span>
                      )}
                    </span>
                    <span className="service-toggle-icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <div
                  className="service-panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={`${service.id}-heading`}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                >
                  <div className="service-panel-inner">
                    <Details />
                    <button
                      type="button"
                      className="btn-accent service-order-button"
                      onClick={() => setOrderService(service)}
                    >
                      سفارش این سرویس
                    </button>
                  </div>
                </div>
              </section>
            </Reveal>
          );
        })}
      </div>

      <Modal
        show={Boolean(orderService)}
        onHide={() => setOrderService(null)}
        centered
        className="order-modal"
        aria-labelledby="order-modal-title"
      >
        <Modal.Header closeButton>
          <Modal.Title id="order-modal-title" dir="rtl">ثبت سفارش</Modal.Title>
        </Modal.Header>
        <Modal.Body dir="rtl">
          {orderService && (
            <p className="order-service-name">{orderService.title}</p>
          )}
          <p>برای ثبت سفارش از طریق یکی از راه‌های ارتباطی در تماس باشید.</p>
          <a className="order-phone" href={contactPhone.href} dir="ltr">
            <FaPhone aria-hidden="true" />
            <span>{contactPhone.label}</span>
          </a>
          <div className="order-socials" aria-label="راه‌های ارتباطی">
            {socialLinks.map(({ name, href, Icon }) => (
              <a
                className="order-social"
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                title={name}
                key={name}
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </Modal.Body>
      </Modal>
    </Container>
  );
}
