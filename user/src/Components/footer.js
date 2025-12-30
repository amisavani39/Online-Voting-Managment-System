import React from "react";

export const Footer = () => {
  return (
    <div>
      <>
        <section className="contact-area" id="contact">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 offset-lg-3">
                <div className="contact-content text-center">
                  <p>Online voting management system</p>
                  <div className="hr" />
                  <h6>maha nager palika , surat</h6>
                  <h6>
                    9878675432<span>|</span>7689045321
                  </h6>
                  <div className="contact-social">
                    <ul style={{ listStyle: "none" }}>
                      <li>
                        <a className="hover-target" href="">
                          <i className="fab fa-facebook-f" />
                        </a>
                      </li>
                      <li>
                        <a className="hover-target" href="">
                          <i className="fab fa-linkedin-in" />
                        </a>
                      </li>
                      <li>
                        <a className="hover-target" href="">
                          <i className="fab fa-github" />
                        </a>
                      </li>

                      <li>
                        <a className="hover-target" href="">
                          <i className="fab fa-pinterest-p" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer>
          <p>Copyright © 2025 |  Alis Talaviya</p>
        </footer>
      </>
    </div>
  );
};
