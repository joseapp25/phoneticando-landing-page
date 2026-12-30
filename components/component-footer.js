const ano = new Date().getFullYear()

class ComponentFooter extends HTMLElement{
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `

            <link rel="stylesheet" href="styles/style.css">

<div class="footer-outer-container">
    <div class="footer-inner-container">

        <div class="footer-title-container">
            <div>Phoneticando</div>
        </div>

            <div class="footer-explore-outer-container">
                <div class="footer-subtitles">EXPLORE</div>
                <div class="footer-explore-inner-container">
                    <div>
                        <a href="https://phoneticando.com.br"
                        target="_blank"
                        rel="noopener"
                        class="footer-explore-links"
                        >phoneticando.com.br
                        </a>
                    </div>
                    <div>
                        <a href="https://trainer.phoneticando.com.br"
                        target="_blank"
                        rel="noopener"
                        class="footer-explore-links"
                        >trainer.phoneticando.com.br
                        </a>
                    </div>
                    <div>
                        <a href="https://hub.phoneticando.com.br"
                        target="_blank"
                        rel="noopener"
                        class="footer-explore-links"
                        >hub.phoneticando.com.br
                        </a>
                    </div>
                </div>
            </div>

            <div class="footer-social-outer-container">
                <div class="footer-subtitles">REDES SOCIAIS</div>
                <div class="footer-social-inner-container">
                    <div>
                        <a href="https://youtube.com/@phoneticando"
                        target="_blank"
                        rel="noopener"
                        >
                        <svg class="footer-svg" viewBox="0 0 24 24">
                            <g clip-path="url(#clip0_5832_4214)">
                            <path d="M21.84 9.07C21.78 8.27 21.69 7.64 21.56 7.17C21.31 6.27 20.73 5.69 19.83 5.44C18.8 5.16 16.19 5 12 5L10.41 5.06C9.31 5.06 8.12 5.09 6.82 5.16C5.5 5.22 4.64 5.31 4.17 5.44C3.27 5.69 2.69 6.27 2.44 7.17C2.16 8.2 2 9.81 2 12L2.06 12.84C2.06 13.44 2.09 14.13 2.16 14.93C2.22 15.73 2.31 16.36 2.44 16.83C2.69 17.73 3.27 18.31 4.17 18.56C5.2 18.84 7.81 19 12 19L13.59 18.94C14.69 18.94 15.88 18.91 17.18 18.84C18.5 18.78 19.36 18.69 19.83 18.56C20.73 18.31 21.31 17.73 21.56 16.83C21.84 15.8 22 14.19 22 12L21.94 11.16C21.94 10.56 21.91 9.87 21.84 9.07ZM15.19 12L10 15V9L15.19 12Z" fill-rule="evenodd" clip-rule="evenodd"/>
                            </g>
                            <defs>
                            <clipPath id="clip0_5832_4214">
                            <rect width="24" height="24" fill="white"/>
                            </clipPath>
                            </defs>
                        </svg>
                        </a>
                    </div>
                    <div>
                        <a href="https://substack.com/@phoneticando"
                        target="_blank"
                        rel="noopener"
                        >
                        <svg class="footer-svg" viewBox="0 0 24 24">
                            <path d="M20 21L12 16.5835L4 21V11.109H20V21Z"/>
                            <path d="M20 9.18201H4V7.05396H20V9.18201Z"/>
                            <path d="M20 5.12585H4V3H20V5.12585Z"/>
                        </svg>
                        </a>
                    </div>
                    <div>
                        <a href="https://linkedin.com/in/phoneticando"
                        target="_blank"
                        rel="noopener"
                        >
                        <svg class="footer-svg" viewBox="0 0 24 24">
                            <path d="M20.4142 3.58579C20.0391 3.21071 19.5304 3 19 3H5C4.46957 3 3.96086 3.21071 3.58579 3.58579C3.21071 3.96086 3 4.46957 3 5V19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21H19C19.5304 21 20.0391 20.7893 20.4142 20.4142C20.7893 20.0391 21 19.5304 21 19V5C21 4.46957 20.7893 3.96086 20.4142 3.58579ZM18.5 13.2V18.5H15.71V13.57C15.71 13.1987 15.5625 12.8426 15.2999 12.5801C15.0374 12.3175 14.6813 12.17 14.31 12.17C13.54 12.17 12.92 12.8 12.92 13.57V18.5H10.13V10.13H12.92V11.24C13.4 10.46 14.39 9.94 15.24 9.94C16.1046 9.94 16.9338 10.2835 17.5452 10.8948C18.1565 11.5062 18.5 12.3354 18.5 13.2ZM8.06794 8.06794C7.75288 8.383 7.32556 8.56 6.88 8.56C5.95 8.56 5.19 7.81 5.19 6.88C5.19 6.43178 5.36805 6.00193 5.68499 5.68499C6.00193 5.36805 6.43178 5.19 6.88 5.19C7.81 5.19 8.56 5.95 8.56 6.88C8.56 7.32556 8.383 7.75288 8.06794 8.06794ZM8.27 10.13V18.5H5.5V10.13H8.27Z" fill-rule="evenodd" clip-rule="evenodd"/>
                        </svg>
                        </a>
                    </div>
                    <div>
                        <a href="https://instagram.com/phoneticando"
                        target="_blank"
                        rel="noopener"
                        >
                        <svg class="footer-svg" viewBox="0 0 24 24">
                            <path d="M18.1339 5.86612C17.8995 5.6317 17.5815 5.5 17.25 5.5C16.9185 5.5 16.6005 5.6317 16.3661 5.86612C16.1317 6.10054 16 6.41848 16 6.75C16 7.08152 16.1317 7.39946 16.3661 7.63388C16.6005 7.8683 16.9185 8 17.25 8C17.5815 8 17.8995 7.8683 18.1339 7.63388C18.3683 7.39946 18.5 7.08152 18.5 6.75C18.5 6.41848 18.3683 6.10054 18.1339 5.86612Z"/>
                            <path d="M15.5355 8.46447C14.5979 7.52678 13.3261 7 12 7C10.6739 7 9.40215 7.52678 8.46447 8.46447C7.52678 9.40215 7 10.6739 7 12C7 13.3261 7.52678 14.5979 8.46447 15.5355C9.40215 16.4732 10.6739 17 12 17C13.3261 17 14.5979 16.4732 15.5355 15.5355C16.4732 14.5979 17 13.3261 17 12C17 10.6739 16.4732 9.40215 15.5355 8.46447ZM9.87868 9.87868C10.4413 9.31607 11.2044 9 12 9C12.7956 9 13.5587 9.31607 14.1213 9.87868C14.6839 10.4413 15 11.2044 15 12C15 12.7956 14.6839 13.5587 14.1213 14.1213C13.5587 14.6839 12.7956 15 12 15C11.2044 15 10.4413 14.6839 9.87868 14.1213C9.31607 13.5587 9 12.7956 9 12C9 11.2044 9.31607 10.4413 9.87868 9.87868Z" fill-rule="evenodd" clip-rule="evenodd"/>
                            <path d="M16.2 2H7.8C6.26174 2 4.78649 2.61107 3.69878 3.69878C2.61107 4.78649 2 6.26174 2 7.8V16.2C2 19.4 4.6 22 7.8 22H16.2C17.7383 22 19.2135 21.3889 20.3012 20.3012C21.3889 19.2135 22 17.7383 22 16.2V7.8C22 4.6 19.4 2 16.2 2ZM5.05442 5.05442C5.72955 4.37928 6.64522 4 7.6 4H16.4C18.39 4 20 5.61 20 7.6V16.4C20 17.3548 19.6207 18.2705 18.9456 18.9456C18.2705 19.6207 17.3548 20 16.4 20H7.6C5.61 20 4 18.39 4 16.4V7.6C4 6.64522 4.37928 5.72955 5.05442 5.05442Z" fill-rule="evenodd" clip-rule="evenodd"/>
                        </svg>
                        </a>
                    </div>
                    <div>
                        <a href="https://tiktok.com/@phoneticando"
                        target="_blank"
                        rel="noopener"
                        >
                        <svg class="footer-svg" viewBox="0 0 24 24">
                            <path d="M15.5402 3C15.5399 4.03743 15.9166 5.03962 16.6002 5.82C17.9602 7.39 19.8402 7.3 19.8402 7.3V10.39C18.2975 10.3926 16.7932 9.90985 15.5402 9.01V15.3C15.5402 18.45 12.9902 21 9.85016 21C6.92016 21 4.16016 18.63 4.16016 15.3C4.16016 11.88 7.18016 9.2 10.6302 9.66V12.82C8.92016 12.29 7.26016 13.58 7.26016 15.3C7.26016 16.74 8.44016 17.9 9.86016 17.9C10.5316 17.8999 11.1768 17.6393 11.6599 17.1729C12.143 16.7066 12.4263 16.071 12.4502 15.4V3H15.5402Z"/>
                        </svg>
                        </a>
                    </div>
                </div>
            </div>

            <div class="footer-contato-outer-container">
                <div class="footer-subtitles">CONTATOS</div>
                <div class="footer-contato-inner-container">
                    <div>
                        <a href="https://wa.me/5521999828080"
                        target="_blank"
                        rel="noopener"
                        ><svg class="footer-svg" viewBox="0 0 24 24">
                            <g clip-path="url(#clip0_5832_4211)">
                            <path d="M16.2315 13.8301C16.3801 13.9025 16.4996 13.9607 16.5608 13.9901C16.6102 14.0138 16.6558 14.0348 16.6975 14.0541C16.867 14.1322 16.9746 14.1818 17.0308 14.2701C17.1008 14.3801 17.1008 14.8701 16.8908 15.4501C16.6908 16.0301 15.7008 16.5601 15.2208 16.6301C14.7908 16.6901 14.2508 16.7201 13.6608 16.5301C13.3008 16.4201 12.8408 16.2701 12.2508 16.0101C9.87979 14.9871 8.28572 12.6571 8.0453 12.3057C8.03425 12.2895 8.02606 12.2775 8.02078 12.2701L8.01884 12.2675C7.89149 12.0977 7.01078 10.9237 7.01078 9.71006C7.01078 8.58446 7.55557 7.98662 7.81266 7.7045C7.83422 7.68084 7.85376 7.6594 7.87078 7.64006C8.10078 7.39006 8.36078 7.33006 8.53078 7.33006H9.01078C9.02815 7.33122 9.04632 7.33144 9.06519 7.33166C9.20928 7.3334 9.39394 7.33564 9.57078 7.76006C9.77078 8.26006 10.2708 9.48006 10.3308 9.60006C10.3908 9.72006 10.4308 9.86006 10.3508 10.0301C10.344 10.0437 10.3374 10.057 10.3309 10.07C10.2617 10.209 10.2105 10.312 10.1008 10.4401C10.0625 10.4848 10.0221 10.5335 9.98135 10.5828C9.89444 10.6879 9.80566 10.7952 9.73078 10.8701C9.60078 11.0001 9.48078 11.1301 9.62078 11.3801C9.77078 11.6301 10.2608 12.4401 11.0008 13.1001C11.8045 13.8183 12.5059 14.1198 12.8486 14.2671C12.9067 14.2921 12.9545 14.3127 12.9908 14.3301C13.2408 14.4601 13.3908 14.4401 13.5308 14.2701C13.6708 14.1101 14.1408 13.5501 14.3108 13.3001C14.4808 13.0601 14.6408 13.1001 14.8708 13.1801C15.0369 13.248 15.7732 13.6068 16.2315 13.8301Z"/>
                            <path d="M15.8384 2.75011C17.042 3.24973 18.134 3.98399 19.0508 4.91006C20.9208 6.78006 21.9508 9.27006 21.9508 11.9201C21.9508 17.3801 17.5008 21.8301 12.0408 21.8301C10.3808 21.8301 8.75078 21.4101 7.30078 20.6201L2.05078 22.0001L3.45078 16.8601C2.59078 15.3601 2.13078 13.6601 2.13078 11.9101C2.13078 6.45006 6.58078 2.00006 12.0408 2.00006C13.3439 1.99552 14.6349 2.25049 15.8384 2.75011ZM7.84078 19.0001C9.11078 19.7501 10.5608 20.1501 12.0408 20.1501C16.5808 20.1501 20.2808 16.4601 20.2608 11.9201C20.2648 10.8372 20.0539 9.76425 19.6402 8.76348C19.2265 7.76272 18.6183 6.85402 17.8508 6.09006C16.3008 4.53006 14.2308 3.67006 12.0308 3.67006C7.49078 3.67006 3.79078 7.37006 3.79078 11.9101C3.79192 13.4593 4.22853 14.977 5.05078 16.2901L5.25078 16.6001L4.42078 19.6401L7.54078 18.8201L7.84078 19.0001Z" fill-rule="evenodd" clip-rule="evenodd"/>
                            </g>
                            <defs>
                            <clipPath id="clip0_5832_4211">
                            <rect width="24" height="24"/>
                            </clipPath>
                            </defs>
                        </svg>
                        </a>
                    </div>
                    <div>
                        <a href="https://t.me/phoneticando"
                        target="_blank"
                        rel="noopener"
                        ><svg class="footer-svg" viewBox="0 0 24 24">
                        <path d="M2 12C2 6.48 6.48 2 12 2C17.52 2 22 6.48 22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12ZM15.51 15.99C15.84 14.22 16.49 10.38 16.64 8.8C16.6453 8.72628 16.6422 8.64148 16.6396 8.56894C16.6373 8.50372 16.6353 8.44841 16.64 8.42C16.63 8.34 16.6 8.23 16.5 8.15C16.38 8.05 16.19 8.03 16.11 8.03C15.73 8.03 15.16 8.23 12.38 9.39C11.41 9.79 9.47 10.63 6.55 11.9C6.08 12.09 5.83 12.27 5.81 12.45C5.77414 12.7638 6.16431 12.8847 6.69945 13.0505C6.76118 13.0696 6.82484 13.0893 6.89 13.11C7.4 13.28 8.08 13.47 8.44 13.48C8.76 13.49 9.12 13.35 9.52 13.08C12.25 11.24 13.65 10.31 13.74 10.29C13.7478 10.2889 13.7558 10.2876 13.7639 10.2864C13.8277 10.2764 13.8967 10.2656 13.95 10.31C13.9724 10.3337 13.9886 10.3624 13.9973 10.3938C14.006 10.4252 14.0069 10.4582 14 10.49C13.9603 10.6568 12.3374 12.1607 11.596 12.8478C11.4038 13.0259 11.2709 13.1491 11.24 13.18C11.1631 13.2582 11.085 13.3324 11.0098 13.4039C10.527 13.8624 10.1635 14.2076 11.02 14.77C11.4426 15.0484 11.7787 15.2774 12.1179 15.5085C12.4611 15.7423 12.8075 15.9784 13.25 16.27C13.3624 16.3442 13.4699 16.4209 13.5747 16.4956C13.9922 16.7932 14.3664 17.06 14.83 17.02C15.09 16.99 15.37 16.74 15.51 15.99Z" fill-rule="evenodd" clip-rule="evenodd"/>
                        </svg>
                        </a>
                    </div>
                    <div>
                        <a href="mailto:contato@phoneticando.com.br"
                        target="_blank"
                        rel="noopener"
                        ><svg class="footer-svg" viewBox="0 0 24 24">
                            <path d="M1 3V21H23V3H1ZM3 6.41421V19H21V6.41421L12 15.4142L3 6.41421ZM19.5858 5H4.41421L12 12.5858L19.5858 5Z" fill-rule="evenodd" clip-rule="evenodd"/>
                        </svg>
                        </a>
                    </div>
                </div>
            </div>

        <div class="footer-copyright-outer-container">
            <div class="footer-copyright-inner-container">
                <span>
                <svg class="footer-coyright-logo" viewBox="0 0 24 24">
                    <path d="M21.0806 3.96429V0.75L2.91797 3.96429H21.0806Z"/>
                    <path d="M17.7446 16.8214L21.0806 5.25H2.91797V11.6786H6.25397L2.91797 23.25H21.0806V16.8214H17.7446Z"/>
                </svg>
                </span>
                <span>Copyright</span>
                <span>&#169;</span>
                <span>${ano}</span>
                <span>|</span>
                <span>Todos os Direitos Reservados</span>
            </div>
        </div>

    </div>
</div>



<style> /* FOOTER CONTAINERS */
.footer-outer-container {
    background-color: var(--graycool0);
    color: var(--graycool1000);
    padding-top: 24px;
    padding-bottom: 24px;
    padding-left: 24px;
    padding-right: 24px;
    margin-top: 40px;
}

.footer-inner-container {
    max-width: 100vw;
    margin-left: auto;
    margin-right: auto;
    display: flex;
    flex-direction: column;
    gap: 24px;
}

@media only screen and (min-width: 600px) {
    .footer-inner-container {
        max-width: 552px;
    }
}
</style>



<style> /* FOOTER TITLE */
.footer-title-container {
    border-bottom: 1px solid var(--graycool300);
    padding-bottom: 24px;
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--sunset600);
    font-family: var(--font-inter-tight);
}

@media only screen and (min-width: 900px) {
    .footer-title-container {
        display: flex;
        justify-content: center;
    }
}

.footer-subtitles {
    margin-bottom: 8px;
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--graycool400);
}
</style>



<style> /* EXPLORE TITLE */
.footer-explore-outer-container {

}

@media only screen and (min-width: 900px) {
    .footer-explore-outer-container {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        width: 222px;
    }
}

.footer-explore-inner-container {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.footer-explore-links {
    color: var(--graycool1000);
    font-weight: 600;
    text-decoration: none;
    transition: all 0.2s ease;
}

.footer-explore-links:hover {
    color: var(--sunset600);
    transition: all 0.2s ease;
}
</style>

<style> /* REDES SOCIAIS */
.footer-social-outer-container {

}

@media only screen and (min-width: 900px) {
    .footer-social-outer-container {
        display: flex;
        flex-direction: column;
        align-items: center;
    }
}

.footer-social-inner-container {
    display: flex;
    gap: 12px;
}
</style>


<style> /* CONTATOS */
.footer-contato-outer-container {

}

@media only screen and (min-width: 900px) {
    .footer-contato-outer-container {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        width: 222px;
    }
}

.footer-contato-inner-container {
    display: flex;
    gap: 12px;
}
</style>



<style> /* SVG-HOVER: REDE SOCIAIS-CONTATOS */
.footer-svg {
    width: 24px;
    height: 24px;
    fill: var(--graycool1000);
    transition: all 0.2s ease;
}

.footer-svg:hover {
    fill: var(--sunset600);
    transition: all 0.2s ease;
}
</style>


<style> /* COPYRIGHT */
.footer-copyright-outer-container {
    border-top: 1px solid var(--graycool300);
    padding-top: 24px;

} 

.footer-copyright-inner-container {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 0.8rem;
}

.footer-coyright-logo {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 24px;
    height: 24px;
    fill: var(--sunset600);
}
</style>

<style> /* DESKTOP */

@media only screen and (min-width: 900px) {
    .footer-inner-container {
        max-width: 50vw;
        display: grid;
        grid-template-columns: repeat(3, auto);
        justify-content: space-between;
        align-items: center;
    }

    .footer-title-container,
    .footer-copyright-outer-container {
        grid-column: 1 / -1; /* span all 3 columns */
    }

    .footer-copyright-inner-container {
        justify-content: center;
    }
}
</style>
        `
    }
}

customElements.define('component-footer', ComponentFooter);