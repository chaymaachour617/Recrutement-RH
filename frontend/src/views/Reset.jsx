import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../service/api'

function Reset() {
    const { token } = useParams()
    const [ formData,setFormData]= useState({
        password: '' ,
        confirmPassword: ''
    })
    const [errors,setErrors] = useState({})
    const [isLoading ,setIsloading] = useState(false)
    const navigate = useNavigate()
    const handleChange = (e) =>{
        const { name , value } = e.target
        setFormData ({
            ...formData,
            [name]: value
        })
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: null 
            })
        }
    }
    const validateForm = () =>{
        const newErrors = {}
        if (!formData.password){
            newErrors.password = 'le mot de passe est requis'

        }
        else if (formData.password.length < 6){
            newErrors.password = 'le mot de passe doit contenir au moins 6 caracteres'

        }
        if (formData.password !== formData.confirmPassword){
            newErrors.confirmPassword = 'les mots de passe ne correspondent pas'
        }
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }
    const handleSubmit = async (e) =>{
        e.preventDefault()
        if (!validateForm()) return
        setIsloading(true)
        try {
            const response = await api.reset(token ,{ newPassword: formData.password })
            console.log('password reset successful', response.data)
            if (response){
                navigate('/login')
            }

        }catch (error) {
            console.error("Erreur lors de la renitialisation", error)
            let errorMessage = "une erreur s'edt produite lors de la reinitialisation"
            if (error.response?.data?.message){
                errorMessage = error.response.data.message
            }
        }finally{
            setIsloading(false)
        }

        
        
    }
 

    
  return (
   <div>
      {/* Header */}
      <div className="container-xxl py-5 bg-dark page-header mb-5">
        <div className="container my-5 pt-5 pb-4">
          <h1 className="display-3 text-white mb-3 animated slideInDown">Réinitialisation du mot de passe</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb text-uppercase">
              <li className="breadcrumb-item"><a href="#">Accueil</a></li>
              <li className="breadcrumb-item"><a href="#">Pages</a></li>
              <li className="breadcrumb-item text-white active" aria-current="page">Réinitialisation</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Main Content */}
      <div className="container-xxl py-5">
        <div className="container">
          <h1 className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">Nouveau mot de passe</h1>
          <div className="row g-4">
            <div className="col-md-3"></div>
            <div className="col-md-6">
              <div className="wow fadeInUp" data-wow-delay="0.5s">
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-12">
                      <div className="form-floating">
                        <input
                          type="password"
                          className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          id="password"
                          placeholder="Nouveau mot de passe"
                        />
                        <label htmlFor="password">Nouveau mot de passe</label>
                        {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="form-floating">
                        <input
                          type="password"
                          className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          id="confirmPassword"
                          placeholder="Confirmer le mot de passe"
                        />
                        <label htmlFor="confirmPassword">Confirmer le mot de passe</label>
                        {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
                      </div>
                    </div>
                    <div className="col-12">
                      <button
                        className="btn btn-primary w-100 py-3"
                        type="submit"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            En cours...
                          </>
                        ) : (
                          'Réinitialiser le mot de passe'
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div className="col-md-3"></div>
          </div>
        </div>
      </div>
    </div>
  )
   }

export default Reset
