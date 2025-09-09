import React, { useEffect, useState } from 'react'
import api from '../service/api';
import { Link } from 'react-router-dom';

function InterviewList() {
    const [entretien, setEntretien] = useState([]);
  const [loading, setLoading] = useState(true);
  const condidatData = JSON.parse(localStorage.getItem('user'));
  const condidateId = condidatData._id;
  useEffect(() => {
    const fetchEntretiens = async () => {
      try {
        const response = await api.getinterviewByCandidatId(condidateId);
      
        setEntretien(response.data?.interviews??[]);
        console.log(response.data.interviews);
      } catch (error) {
        console.error("Erreur lors de la récupération des entretiens:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEntretiens();
  }, [condidateId]);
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
    <div className="container-xxl py-5">
      <div className="container">
        <h1 className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
          Mes Entretiens
        </h1>
        {entretien.length === 0 ? (
          <div className="text-center py-5">
            <h4>Vous n'avez pas d'entretiens programmés</h4>
            <p className="text-muted">Vous serez notifié lorsqu'un entretien sera planifié pour vous</p>
            <Link className="btn btn-primary mt-3" to="/candidatePostulation">
              Voir mes candidatures
            </Link>
          </div>
        ) : (
          <div className="row g-4">
            {entretien.map((entretien) => (
              <div key={entretien._id} className="col-md-6">
                <div className="card mb-4">
                  <div className="card-body">
                    <h5 className="card-title">
                      {entretien.offre?.titre || 'Entretien'}
                    </h5>
                    <h6 className="card-subtitle mb-2 text-muted">
                      {entretien.recruteur?.nom || 'Entreprise'}
                    </h6>
                    <div className="mb-3">
                      <i className="far fa-calendar-alt text-primary me-2" />
                      <strong>Début:</strong>{' '}
                      {new Date(entretien.start).toLocaleString()}
                    </div>
                    <div className="mb-3">
                      <i className="far fa-calendar-alt text-primary me-2" />
                      <strong>Fin:</strong>{' '}
                      {new Date(entretien.start).toLocaleString()}
                    </div>
                    <div className="mb-3">
                      <i className="fas fa-map-marker-alt text-primary me-2" />
                      <strong>Lieu:</strong>{' '}
                      {entretien.type === 'presentiel'
                        ? entretien.details?.lieu || 'À confirmer'
                        : `Virtuel - ${entretien.details?.meetingLink || 'Lien à venir'}`}
                    </div>
                    <div className="mb-3">
                      <i className="fas fa-sticky-note text-primary me-2" />
                      <strong>Notes:</strong>{' '}
                      {entretien.details?.notes || 'Aucune note'}
                    </div>
                    <div className="mb-3">
                      <i className="fas fa-info-circle text-primary me-2" />
                      <strong>Statut:</strong>{' '}
                      <span
                        className={`badge ${
                          entretien.resultat === 'confirmé'
                            ? 'bg-success'
                            : entretien.resultat === 'annulé'
                            ? 'bg-danger'
                            : 'bg-warning'
                        } ms-2`}
                      >
                        {entretien.resultat}
                      </span>
                    </div>
                    {/* Bouton pour rejoindre la réunion */}
                    {entretien.type === 'en_ligne' && entretien.details?.meetingLink && (
                      <div className="mt-3">
                        <a
                          href={entretien.details.meetingLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-success"
                        >
                          <i className="fas fa-video me-2"></i>
                          Rejoindre la réunion
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default InterviewList
