import "./SocialBar.css";

function SocialBar() {
    return (
        <div className="social-bar">
            <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="linkedin"
            >
                in
            </a>

            <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                className="instagram"
            >
                ⧗
            </a>

            <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noreferrer"
                className="facebook"
            >
                f
            </a>

            <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noreferrer"
                className="youtube"
            >
                ▶
            </a>
        </div>
    );
}

export default SocialBar;
