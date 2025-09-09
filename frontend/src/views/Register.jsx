import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../service/api'

function Register() {
    const [data, setData] = useState({role:'condidat'})
    const [errors , setErrors] = useState({})
    const navigate = useNavigate()
    const changeHandler = (e) => {
        setData ({
            ...data,
            [e.target.name]: e.target.value
        })
        if (errors[e.target.name]) {
            setErrors({
                ...errors,
                [e.target.name]: null
            })
        }
    }
    const validateForm = () => {
        const newErrors =  {}
        if (!data.lastname) newErrors.lastname = "le lastname est requis"
        if (!data.firstname) newErrors.firstname  = "le firstname est requis"
        if (!data.email) newErrors.email = "l'email est requis"
        if (!data.password || data.password.length < 6) newErrors.password = "le mot de passe doit contenir au moins 6 caracters"
        setErrors(newErrors)
        return Object.keys(newErrors).length ===0
        
    }
    const registerCondidat = async(e) =>{
        e.preventDefault()
        if (!validateForm()) return 
        try {
            const response = await api.register(data)
            console.log('register condidat' , response)
            navigate('/login')
        }catch(error){
            console.log(error)
        }
        
    }

  return (
   <div>
      {/* Header End */}
      <div className="container-xxl py-5 bg-dark page-header mb-5">
        <div className="container my-5 pt-5 pb-4">
          <h1 className="display-3 text-white mb-3 animated slideInDown">Register</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb text-uppercase">
              <li className="breadcrumb-item"><a href="#">Home</a></li>
              <li className="breadcrumb-item"><a href="#">Pages</a></li>
              <li className="breadcrumb-item text-white active" aria-current="page">Register</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Header End */}
      {/* Contact Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <h1 className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">Register</h1>
          <div className="row g-4">
            <div className="col-md-3"></div>
            <div className="col-md-6">
              <div className="wow fadeInUp" data-wow-delay="0.5s">
                <form onSubmit={registerCondidat}>
                  <div className="row g-3">
                    
                    <div className="col-md-12">
                      <div className="form-floating">
                        <input
                          type="text"
                          className={`form-control ${errors.firstname ? 'is-invalid' : ''}`}
                          onChange={changeHandler}
                          id="firstname"
                          placeholder="firstname"
                          name="firstname"
                        />
                        <label htmlFor="firstname">firstname</label>
                        {errors.prenom && <div className="invalid-feedback">{errors.prenom}</div>}
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="form-floating">
                        <input
                          type="text"
                          className={`form-control ${errors.lastname ? 'is-invalid' : ''}`}
                          onChange={changeHandler}
                          id="lastname"
                          placeholder="lastname"
                          name="lastname"
                        />
                        <label htmlFor="lastname">lastname</label>
                        {errors.lastname && <div className="invalid-feedback">{errors.lastname}</div>}
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="form-floating">
                        <input
                          type="email"
                          className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                          onChange={changeHandler}
                          id="email"
                          placeholder="email"
                          name="email"
                        />
                        <label htmlFor="email">Email</label>
                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="form-floating">
                        <input
                          type="text"
                          className="form-control"
                          onChange={changeHandler}
                          id="adresse"
                          placeholder="adresse"
                          name="adresse"
                        />
                        <label htmlFor="adresse">Adresse</label>
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="form-floating">
                        <input
                          type="tel"
                          className="form-control"
                        onChange={changeHandler}
                          id="phoneNumer"
                          placeholder="phoneNumber"
                          name="phoneNumber"
                        />
                        <label htmlFor="phoneNumber">Telephone</label>
                      </div>
                    </div>
                  
                    <div className="col-md-12">
                      <div className="form-floating">
                        <input
                          type="password"
                         className={`form-control ${errors.motDePasse ? 'is-invalid' : ''}`}
                          onChange={changeHandler}
                          name="password"
                          id="password"
                          placeholder="password"
                        />
                        <label htmlFor="motDePasse">Mot De Passe</label>
                        {errors.motDePasse && <div className="invalid-feedback">{errors.motDePasse}</div>}
                      </div>
                    </div>
                    <div className="col-12">
                      <button className="btn btn-primary w-100 py-3" type="submit">Register</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div className="col-md-3"></div>
          </div>
        </div>
      </div>
      {/* Contact End */}
    </div>
  )
}

export default Register
