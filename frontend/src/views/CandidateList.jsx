import React, { useEffect, useState } from 'react'
import api from '../service/api'
import { Link } from 'react-router-dom'
import Swal from 'sweetalert2'; // Pour les alertes stylisées
function CandidateList() {
  const [appliedJobs, setAppliedJobs] = useState([])
  const [loading, setLoding] = useState(true)
  const [filter, setFilter] = useState('all')
  const candidateData = JSON.parse(localStorage.getItem('user'))
  const candidateId = candidateData._id

  useEffect(() => {
    const fetchAppliedJobs = async () => {
      try {
        const response = await api.getCandidatureByCandidatId(candidateId)
        console.log("candidature by candidat id ", response.data.candidatures)

        setAppliedJobs(response.data.candidatures)
        console.log(appliedJobs)
      } catch (error) {
        console.error(error)
      }
      finally {
        setLoding(false)
      }
    }

    fetchAppliedJobs();
  }, [candidateId])

  const handleDeleteApplication = async (applicationId) => {
    try {
      const result = await Swal.fire({
        title: 'Êtes-vous sûr?',
        text: "Vous ne pourrez pas annuler cette action!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085D6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Oui, supprimer!',
        cancelButtonText: 'Annuler'
      });
      if (result.isConfirmed) {
        await api.deleteCandidateur(applicationId);
        setAppliedJobs(appliedJobs.filter(job => job._id !== applicationId));
        Swal.fire(
          'Supprimé!',
          'Votre candidature a été supprimée.',
          'success'
        );
      }
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
      Swal.fire(
        'Erreur!',
        'Une erreur est survenue lors de la suppression.',
        'error'
      );
    }
  };
  const filteredJobs = appliedJobs.filter(job => {
    if (filter === 'all') return true;
    return true;
  });
  if (loading) {
    return (
      <div className="container-xxl py-5">
        <div className="container text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Chargement...</span>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div>
      <div className="container-xxl py-5">
        <div className="container">
          <h1 className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
            Mes candidatures
          </h1>
          <div className="tab-class text-center wow fadeInUp" data-wow-delay="0.3s">
            <ul className="nav nav-pills d-inline-flex justify-content-center border-bottom mb-5">
              <li className="nav-item">
                <button
                  className={`d-flex align-items-center text-start mx-3 ms-0 pb-3 ${filter === 'all' ? 'active' : ''}`}
                  onClick={() => setFilter('all')}
                >
                  <h6 className="mt-n1 mb-0">Toutes</h6>
                </button>
              </li>
            </ul>
            <div className="tab-content">
              <div className="tab-pane fade show p-0 active">
                {filteredJobs.length === 0 ? (
                  <div className="text-center py-5">
                    <h4>Vous n'avez postulé à aucune offre</h4>
                    <p className="text-muted">Commencez à explorer les offres disponibles</p>
                    <Link className="btn btn-primary mt-3" to="/offer">
                      Voir les offres disponibles
                    </Link>
                  </div>
                ) : (
                  filteredJobs.map((application) => (
                    <div key={application._id} className="job-item p-4 mb-4">
                      <div className="row g-4">
                        <div className="col-sm-12 col-md-8 d-flex align-items-center">
                          <img
                            className="flex-shrink-0 img-fluid border rounded"
                            src={
                              application.offre?.recruteur?.[0]?.image
                                ? `http://localhost:3000/file/${application.offre[0].recruteur[0].image}`
                                : "img/com-logo-1.jpg"
                            } alt="Company logo"
                            style={{ width: 80, height: 80 }}
                          />
                          <div className="text-start ps-4">
                            <h5 className="mb-3">{application.offre?.[0]?.titre || 'Titre non disponible'}</h5>
                            <span className="text-truncate me-3">
                              <i className="fa fa-map-marker-alt text-primary me-2" />
                              {application.offre?.[0]?.localisation || 'Localisation non disponible'}
                            </span>
                            <span className="text-truncate me-3">
                              <i className="far fa-user text-primary me-2" />
                              {application.offre?.[0].recruteur?.[0]?.firstName + "              " + application.offre?.[0].recruteur?.[0]?.lastName || 'Recruteur inconnu'}
                            </span>
                            <span className="text-truncate me-0">
                              <i className="far fa-money-bill-alt text-primary me-2" />
                              {application.offre?.[0]?.salaire || 'Salaire non disponible'}
                            </span>
                          </div>
                        </div>
                        <div className="col-sm-12 col-md-4 d-flex flex-column align-items-start align-items-md-end justify-content-center">
                          <div className="d-flex mb-3">
                            <span className="text-truncate me-0">
                              <i className="far fa-money-bill-alt text-primary me-2" />
                              {application.offre?.[0]?.salaire || 'Salaire non disponible'}
                            </span>
                          </div>
                          <small className="text-truncate">
                            <i className="far fa-calendar-alt text-primary me-2" />
                            Postulé le: {new Date(application.interviewDate).toLocaleDateString()}
                          </small>
                          {/* Bouton de suppression */}
                          <button
                            className="btn btn-danger btn-sm mt-2"
                            onClick={() => handleDeleteApplication(application._id)}
                            disabled={application.status === 'accepté' || application.status === 'refusé'}
                            title={application.status === 'accepté' || application.status === 'refusé' ?
                              "Impossible de supprimer une candidature acceptée ou refusée" : ""}
                          >
                            <i className="fas fa-trash-alt me-1"></i>
                            Supprimer
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CandidateList