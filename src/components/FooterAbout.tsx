import MapPinIcon from "./icons/MapPinIcon"
import PhoneIcon from "./icons/PhoneIcon"
import type { Shop } from "../types"
import BrandLogo from "./icons/BrandLogo"

type FooterAboutProps = {
    shop: Shop
}

export default function FooterAbout({ shop }: FooterAboutProps) {
    const phoneNumber = shop.phone

    return (
        <section
            className="footer-column"
            aria-labelledby="footer-about-title"
        >
            <h2
                className="footer-column__title footer-brand"
                id="footer-about-title"
            >
                <BrandLogo className="footer-brand__logo" />
                سوپرمارکت بوی کد
            </h2>
            <p className="footer-column__text">{shop.about}</p>
            <address className="footer-contact">
                <p className="footer-contact__item">
                    <MapPinIcon className="footer-icon" />
                    {shop.address}
                </p>
                <p className="footer-contact__item">
                    <PhoneIcon className="footer-icon" />
                    <a
                        className="footer-contact__link"
                        href={"tel:" + phoneNumber.replaceAll("-", "")}
                        dir="ltr"
                    >
                        {phoneNumber}
                    </a>
                </p>
            </address>
        </section>
    )
}