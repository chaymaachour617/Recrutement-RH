import React, { use, useEffect, useState } from 'react'
import Carousel from '../components/Carousel'
import api from '../service/api';
import { Link } from 'react-router-dom';

function Layout() {
  const [offre, setoffre] = useState([]);
  const fetchlisteoffre = async () => {
    try {
      const response = await api.getOffre();
      setoffre(response.data.newoffre)
      console.log("offer list", response.data.newoffre)
    } catch (error) {
      return console.error

    }

  }
  const [Category, setcategory] = useState([]);
  const fetchlistcategory = async () => {
    try {
      const response = await api.getCategory();
      setcategory(response.data.catg)
      console.log("category list", response.data.catg
      )
    } catch (error) {
      return console.error
    }
  }
  useEffect(() => {
    fetchlisteoffre();
    fetchlistcategory();
  }, []);

  return (
    <div>
      {/* Carousel Start */}
      <Carousel />
      {/* Carousel End */}
      {/* Search Start */}
      <div className="container-fluid bg-primary mb-5 wow fadeIn" data-wow-delay="0.1s" style={{ padding: 35 }}>
        <div className="container">
          <div className="row g-2">
            <div className="col-md-10">
              <div className="row g-2">
                <div className="col-md-4">
                  <input type="text" className="form-control border-0" placeholder="Keyword" />
                </div>
                <div className="col-md-4">
                  <select className="form-select border-0">
                    <option selected>Category</option>
                    <option value={1}>Category 1</option>
                    <option value={2}>Category 2</option>
                    <option value={3}>Category 3</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <select className="form-select border-0">
                    <option selected>Location</option>
                    <option value={1}>Location 1</option>
                    <option value={2}>Location 2</option>
                    <option value={3}>Location 3</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="col-md-2">
              <button className="btn btn-dark border-0 w-100">Search</button>
            </div>
          </div>
        </div>
      </div>
      {/* Search End */}
      {/* Category Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <h1 className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">Explore By Category</h1>
          <div className="row g-4">
            {
              Category ? (

                Category.map((cat) => (
                  <Link to={`/category/${cat._id}`} className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.1s">
                    <a className="cat-item rounded p-4" href>
                      <i className="fa fa-3x fa-mail-bulk text-primary mb-4" />
                      <h6 className="mb-3">{cat.name}</h6>
                    </a>
                  </Link>
                ))



              ) : (<p> no data found</p>)
            }



          </div>
        </div>
      </div>
      {/* Category End */}
      {/* About Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6 wow fadeIn" data-wow-delay="0.1s">
              <div className="row g-0 about-bg rounded overflow-hidden">
                <div className="col-6 text-start">
                  <img className="img-fluid w-100" src="img/about-1.jpg" />
                </div>
                <div className="col-6 text-start">
                  <img className="img-fluid" src="img/about-2.jpg" style={{ width: '85%', marginTop: '15%' }} />
                </div>
                <div className="col-6 text-end">
                  <img className="img-fluid" src="img/about-3.jpg" style={{ width: '85%' }} />
                </div>
                <div className="col-6 text-end">
                  <img className="img-fluid w-100" src="img/about-4.jpg" />
                </div>
              </div>
            </div>
            <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
              <h1 className="mb-4">We Help To Get The Best Job And Find A Talent</h1>
              <p className="mb-4">We are dedicated to connecting top talent with the right opportunities.
                Whether you're looking for your next career move or searching for the perfect
                candidate to grow your team, our platform provides the tools and support to make it happen.
                With a focus on quality, efficiency, and mutual success, we help both employers and job seekers
                reach their goals.</p>
              <a className="btn btn-primary py-3 px-5 mt-3" href>Read More</a>
            </div>
          </div>
        </div>
      </div>
      {/* About End */}
      {/* Jobs Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <h1 className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">Job Listing</h1>
          <div className="tab-class text-center wow fadeInUp" data-wow-delay="0.3s">
            <ul className="nav nav-pills d-inline-flex justify-content-center border-bottom mb-5">
              <li className="nav-item">
                <a className="d-flex align-items-center text-start mx-3 ms-0 pb-3 active" data-bs-toggle="pill" href="#tab-1">
                  <h6 className="mt-n1 mb-0">Featured</h6>
                </a>
              </li>
              <li className="nav-item">
                <a className="d-flex align-items-center text-start mx-3 pb-3" data-bs-toggle="pill" href="#tab-2">
                  <h6 className="mt-n1 mb-0">Full Time</h6>
                </a>
              </li>
              <li className="nav-item">
                <a className="d-flex align-items-center text-start mx-3 me-0 pb-3" data-bs-toggle="pill" href="#tab-3">
                  <h6 className="mt-n1 mb-0">Part Time</h6>
                </a>
              </li>
            </ul>
            <div className="tab-content">
              <div id="tab-1" className="tab-pane fade show p-0 active">
                {offre ? (
                  offre.slice().map((off) => (
                    <div className="job-item p-4 mb-4">
                      <div className="row g-4">
                        <Link to={`/jobdetail/${off._id}`} className="col-sm-12 col-md-8 d-flex align-items-center">
                          <img className="flex-shrink-0 img-fluid border rounded" src="img/com-logo-1.jpg" alt style={{ width: 80, height: 80 }} />
                          <div className="text-start ps-4">
                            <h5 className="mb-3">{off.titre} </h5>
                            <span className="text-truncate me-3"><i className="fa fa-map-marker-alt text-primary me-2" />{off.localisation
                            }</span>
                            <span className="text-truncate me-3"><i className="far fa-clock text-primary me-2" />{off?.category?.name}</span>
                            <span className="text-truncate me-0"><i className="far fa-money-bill-alt text-primary me-2" />{off.salaire}</span>
                          </div>
                        </Link>
                        <div className="col-sm-12 col-md-4 d-flex flex-column align-items-start align-items-md-end justify-content-center">
                          <div className="d-flex mb-3">
                            <a className="btn btn-light btn-square me-3" href><i className="far fa-heart text-primary" /></a>
                            <a className="btn btn-primary" href>Apply Now</a>
                          </div>
                          <small className="text-truncate"><i className="far fa-calendar-alt text-primary me-2" />Date Line: {new Date(off.dateFin).toISOString()}
                          </small>
                        </div>
                      </div>

                    </div>
                  ))
                ) : (<p> no data found</p>)
                }
                <a className="btn btn-primary py-3 px-5" href>Browse More Jobs</a>
              </div>
              <div id="tab-2" className="tab-pane fade show p-0">
                {offre ? (offre.filter((offer) => offer?.category?.name === "full time")
                  .map((offer) => (<div className="job-item p-4 mb-4" key={offer._id}>
                    <div className="row g-4">
                      <div className="col-sm-12 col-md-8 d-flex align-items-center">
                        <img className="flex-shrink-0 img-fluid border rounded" src="img/com-logo-1.jpg" alt style={{ width: 80, height: 80 }} />
                        <Link to={`/job-detail/${offer._id}`} className="text-start ps-4">
                          <h5 className="mb-3">{offer?.titre}</h5>
                          <span className="text-truncate me-3"><i className="fa fa-map-marker-alt text-primary me-2" />{offer.localisation}</span>
                          <span className="text-truncate me-0"><i className="far fa-clock text-primary me-2" />{offer?.category?.name}</span>
                          <span className="text-truncate me-0"><i className="far fa-money-bill-alt text-primary me-2" />{offer.salaire}</span>
                        </Link>
                      </div>
                      <div className="col-sm-12 col-md-4 d-flex flex-column align-items-start align-items-md-end justify-content-center">
                        <div className="d-flex mb-3">
                          <a className="btn btn-light btn-square me-3" href><i className="far fa-heart text-primary" /></a>
                          <a className="btn btn-primary" href>Apply Now</a>
                        </div>
                        <small className="text-truncate"><i className="far fa-calendar-alt text-primary me-2" />{offer.dateFin}</small>
                      </div>
                    </div>
                  </div>))) : (<p>no data found</p>)}
                <a className="btn btn-primary py-3 px-5" href>Browse More Jobs</a>
              </div>
              <div id="tab-3" className="tab-pane fade show p-0">
                {offre ? (offre.filter(offer => offer?.category?.name === "part time")
                  .map(offer => (
                    <div className="job-item p-4 mb-4" key={offer._id}>
                      <div className="row g-4">
                        <div className="col-sm-12 col-md-8 d-flex align-items-center">
                          <img className="flex-shrink-0 img-fluid border rounded" src="img/com-logo-1.jpg" alt style={{ width: 80, height: 80 }} />
                          <Link to={`/job-detail/${offer._id}`} className="text-start ps-4">
                            <h5 className="mb-3">{offer?.titre}</h5>
                            <span className="text-truncate me-3"><i className="fa fa-map-marker-alt text-primary me-2" />{offer?.localisation}</span>
                            <span className="text-truncate me-3"><i className="far fa-clock text-primary me-2" />{offer?.category?.name}</span>
                            <span className="text-truncate me-0"><i className="far fa-money-bill-alt text-primary me-2" />{offer?.salaire}</span>
                          </Link>
                        </div>
                        <div className="col-sm-12 col-md-4 d-flex flex-column align-items-start align-items-md-end justify-content-center">
                          <div className="d-flex mb-3">
                            <a className="btn btn-light btn-square me-3" href><i className="far fa-heart text-primary" /></a>
                            <a className="btn btn-primary" href>Apply Now</a>
                          </div>
                          <small className="text-truncate"><i className="far fa-calendar-alt text-primary me-2" />{offer?.dateFin}</small>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (<p>no data found</p>)}
                <a className="btn btn-primary py-3 px-5" href>Browse More Jobs</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Jobs End */}
      {/* Testimonial Start */}
      <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
        <div className="container">
          <h1 className="text-center mb-5">Our Clients Say!!!</h1>
          <div className="owl-carousel testimonial-carousel">
            <div className="testimonial-item bg-light rounded p-4">
              <i className="fa fa-quote-left fa-2x text-primary mb-3" />
              {/* <p>Dolor et eos labore, stet justo sed est sed. Diam sed sed dolor stet amet eirmod eos labore diam</p> */}
              <div className="d-flex align-items-center">
                <img className="img-fluid flex-shrink-0 rounded" src="img/testimonial-1.jpg" style={{ width: 50, height: 50 }} />
                <div className="ps-3">
                  <h5 className="mb-1">Client Name</h5>
                  <small>Profession</small>
                </div>
              </div>
            </div>
            <div className="testimonial-item bg-light rounded p-4">
              <i className="fa fa-quote-left fa-2x text-primary mb-3" />
              {/* <p>Dolor et eos labore, stet justo sed est sed. Diam sed sed dolor stet amet eirmod eos labore diam</p> */}
              <div className="d-flex align-items-center">
                <img className="img-fluid flex-shrink-0 rounded" src="img/testimonial-2.jpg" style={{ width: 50, height: 50 }} />
                <div className="ps-3">
                  <h5 className="mb-1">Client Name</h5>
                  <small>Profession</small>
                </div>
              </div>
            </div>
            <div className="testimonial-item bg-light rounded p-4">
              <i className="fa fa-quote-left fa-2x text-primary mb-3" />
              {/* <p>Dolor et eos labore, stet justo sed est sed. Diam sed sed dolor stet amet eirmod eos labore diam</p> */}
              <div className="d-flex align-items-center">
                <img className="img-fluid flex-shrink-0 rounded" src="img/testimonial-3.jpg" style={{ width: 50, height: 50 }} />
                <div className="ps-3">
                  <h5 className="mb-1">Client Name</h5>
                  <small>Profession</small>
                </div>
              </div>
            </div>
            <div className="testimonial-item bg-light rounded p-4">
              <i className="fa fa-quote-left fa-2x text-primary mb-3" />
              {/* <p>Dolor et eos labore, stet justo sed est sed. Diam sed sed dolor stet amet eirmod eos labore diam</p> */}
              <div className="d-flex align-items-center">
                <img className="img-fluid flex-shrink-0 rounded" src="img/testimonial-4.jpg" style={{ width: 50, height: 50 }} />
                <div className="ps-3">
                  <h5 className="mb-1">Client Name</h5>
                  <small>Profession</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Testimonial End */}
    </div>
  )
}

export default Layout
