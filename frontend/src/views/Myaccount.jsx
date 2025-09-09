import React, { useEffect, useState } from 'react'
import api from '../service/api';
import Swal from "sweetalert2"

function Myaccount() {
    const [profileData , setProfileData ] = useState({
        lastName:'',
        firstName:'',
        email:'',
        adresse:'',
        phonenumber: '',
        password:'',
        image: '',
        experience:[],
        education:[],
        skill:[],
        certification:[]

        

    });
    const user = localStorage.getItem('user');
    const parsuser= JSON.parse(user);
    const id = parsuser?._id
    const getInformation = async (id) => {
        try {
            const response = await api.getcondidatbyID(id);
            console.log("info user" ,response.data.newcondidat);
            if (response.data.newcondidat) {
        setProfileData({
          lastName: response.data.newcondidat.lastName || '',
          firstName: response.data.newcondidat.firstName || '',
          email: response.data.newcondidat.email || '',
          adresse: response.data.newcondidat.adresse || '',
          
          experience: response.data.newcondidat.experience || '',
          
          
          education: response.data.newcondidat.education || [],
          skill: response.data.newcondidat.skill || [],
          certification: response.data.newcondidat.certification || [],
          entretien: response.data.newcondidat.entretien || [],
          
        });
      } 

        }
        catch(error){
             console.log(error)
        }
    };
    useEffect(() => {
        getInformation(id);
    }, [id]);


    const onChangeHandler  = (e) =>{
        setProfileData({...profileData, [e.target.name ]: e.target.value});
    };

    // skill 
    const [newskill , setNewskill] = useState({titre : "",description :"" ,level: ""});
    const [editSkill , setEditSkill] = useState(null);
    const[newCertification,setNewCertification]=useState({
        name:'',company:'',description:'',datereception:''
     })
    const [editingCertification, setEditingCertifiaction] = useState(null);
     const [newExperience,setNewExperience]=useState(
            {
            titre:'',company:'',description:'',dateStart:'',dateEnd:'',role:''
    
            }
         )
     const [editingExperience,setEditingExperience]=useState(null)
     const [newEducation,setNewEducation]=useState(
        {
         titre:'',institution:'',datereception:''
        }
          )
     
     const [editingEducation,setEditingEducation]=useState(null)

    const addSkill = async (e) => {
        e.preventDefault()
        try {
const response = await api.createSKILL({...newskill, condidat:id});

            setProfileData({
                ...profileData,
                skill : [...profileData.skill , response.data]
            });
            setNewskill({titre :'' , level: '' , description:""});
            Swal.fire('succes', 'akill added' , 'succes');
            getInformation(id)
        }catch (error) {
            Swal.fire('error' ,  'error lors de lajout', 'error' );
            console.error(error)

        }
    };
     const updateSkill = async (e) => {
                e.preventDefault()

        try {
            const response = await api.updateSKILL(editSkill._id, newskill);
        
    setEditSkill(null) 
    setNewskill({titre :'' , level: '' , description:""}) 
    Swal.fire('succes', 'competence nodifie ' , 'succes')   
    getInformation(id)   
} catch (error) {
    Swal.fire('Error', 'error lors de la modification' , 'error')
    console.error(error)
}

    };
    const deleteSkill = async (e,id) => {
                e.preventDefault()

        try {
            await api.deleteSKILL(id);
            setProfileData({
                ...profileData,
                skill: profileData.skill.filter(comp => comp._id !== id)
            });
            Swal.fire('succes', 'skill supprime ', "success");

        }catch (error) {
            Swal.fire('errur' , 'competence erreur lors de la suppression' , 'error')
        }

    } 
    const startEditingCompetence = (e,comp) => {
        e.preventDefault()
        setEditSkill(comp);
        setNewskill({ titre: comp.titre, description: comp.description  , level :comp.level });
    };
    //certification
   const addCertification=async()=>{
        try {
        const response = await api.addCertification({...newCertification, candidate:id});
      setProfileData({
        ...profileData,
        certification: [...profileData.certification, response.data]
      });
      setNewCertification({ 
              name:'',company:'',description:'',datereception:''
 }
    );
      Swal.fire('Succès', 'Certification ajoutée', 'success');
         getInformation(id)
    } catch (error) {
      Swal.fire('Erreur', 'Erreur lors de l\'ajout', 'error');
    }
      }
   const updateCertification = async () => {
  if (!editingCertification || !editingCertification._id) {
    Swal.fire('Erreur', 'Aucune certification sélectionnée', 'error');
    return;
  }
  try {
    await api.updateCertification(editingCertification._id, newCertification);
    getInformation(id);
    setEditingCertifiaction(null);
    setNewCertification({ name:'', company:'', description:'', datereception:'' });
    Swal.fire('Succès', 'Certification modifiée', 'success');
  } catch (error) {
    Swal.fire('Erreur', 'Erreur lors de la modification', 'error');
  }
};

  const deleteCertification = async (id) => {
    try {
      await api.deleteCertification(id);
      setProfileData({
        ...profileData,
        certification: profileData.certification.filter(cert => cert._id !== id)
      });
      Swal.fire('Succès', 'Certification supprimée', 'success');
    } catch (error) {
      Swal.fire('Erreur', 'Erreur lors de la suppression', 'error');
    }
  };
     const startEditingCertification = (e,cert) => {
    e.preventDefault()
  setEditingCertifiaction(cert);
  setNewCertification({
    name: cert.name,
    company: cert.company,
    description: cert.description,
    datereception: cert.datereception
  });
};
//experience
const addExperience =async()=>{
        try {
        const response = await api.createExperience({...newExperience, candidate:id});
      setProfileData({
        ...profileData,
        experience: [...profileData.experience, response.data]
      });
      setNewExperience({ 
        title:'',company:'',description:'',dateStart:'',dateEnd:'',role:''
 }
    );
      Swal.fire('Succès', 'experience ajoutée', 'success');
         getInformation(id)
    } catch (error) {
      Swal.fire('Erreur', 'Erreur lors de l\'ajout', 'error');
    }
      }
 const updateExperiece = async (e) => {
                e.preventDefault()

        try {
            const response = await api.updateEXPERIENCE(editingExperience._id, newExperience);
        
    setEditingExperience(null) 
    setNewExperience({
            titre:'',company:'',description:'',dateStart:'',dateEnd:'',role:''
    
            }) 
    Swal.fire('succes', 'experiencee nodifie ' , 'succes')   
    getInformation(id)   
} catch (error) {
    Swal.fire('Error', 'error lors de la modification' , 'error')
    console.error(error)
}

    };
const deleteExperience = async (id) => {
    try {
      await api.deleteEXperience(id);
      setProfileData({
        ...profileData,
        experience: profileData.experience.filter(exp => exp._id !== id)
      });
      Swal.fire('Succès', 'experience supprimée', 'success');
    } catch (error) {
      Swal.fire('Erreur', 'Erreur lors de la suppression', 'error');
    }
  };
const startEditingExperience = (e,exp) => {
    e.preventDefault()
  setEditingExperience(exp);
  setNewExperience({
    titre: exp.title,
    company: exp.company,
    description: exp.description,
    dateStart: exp.dateStart,
    dateEnd: exp.dateEnd,
    role: exp.role
  });
};
//education
const addEducation =async()=>{
        try {
        const response = await api.createEDUCATION({...newEducation, candidate:id});
      setProfileData({
        ...profileData,
        education: [...profileData.education, response.data]
      });
      setNewEducation({ 
        titre:'',institution:'',datereception:''
 }
    );
      Swal.fire('Succès', 'education ajoutée', 'success');
         getInformation(id)
    } catch (error) {
      Swal.fire('Erreur', 'Erreur lors de l\'ajout', 'error');
    }
      }
const updateEducation = async (e) => {
                e.preventDefault()

        try {
            const response = await api.updateEDUCATION(editingEducation._id, newEducation);
        
    setEditingEducation(null) 
    setNewEducation({
            titre:'',institution:'',datereception:''
    
            }) 
    Swal.fire('succes', 'education nodifie ' , 'succes')   
    getInformation(id)   
} catch (error) {
    Swal.fire('Error', 'error lors de la modification' , 'error')
    console.error(error)
}

    };
const deleteEducation = async (id) => {
    try {
      await api.deleteEDUCATION(id);
      setProfileData({
        ...profileData,
        education: profileData.education.filter(educ => educ._id !== id)
      });
      Swal.fire('Succès', 'education supprimée', 'success');
    } catch (error) {
      Swal.fire('Erreur', 'Erreur lors de la suppression', 'error');
    }
  };
const starteditingEducation = (e,educ) => {
    e.preventDefault()
  setEditingEducation(educ);
  setNewEducation({
    titre: educ.titre,
    institution: educ.institution,
     datereception: educ.datereception
   
  });
};

const cancelEditing = () => {
    setEditSkill(null);
  /*   setEditingCertification(null);
    setEditingFormation(null);
    setEditingExperience(null); */
    setEditSkill({titre : "",description :"" ,level: ""});
  /*   setNewCertification({ nomCertification: '', dateObtention: '' });
    setNewFormation({ nomFormation: '', dateObtention: '', organisme: '' });
    setNewexpérience({
      nomExperience: '',
      entreprise: '',
      dateDebut: '',
      dateFin: '',
      description: ''
    }); */
  };
  return (
    <div className='container-fluid' style={{ backgroundColor: '#F8FFF8', minHeight: '100vh', padding: '20px 0' }}>
      <div className='card' style={{ maxWidth: "800px", margin: "auto", border: '1px solid #2E7D32', borderRadius: '10px' }}>
        <div className='card-body2' style={{ padding: "20px" }}>
          <h5
            className='card-title fw-semibold mb-4 text-center'
            style={{ fontSize: "24px", color: "#2E7D32", fontWeight: '600' }}>
            Profil Candidat
          </h5>
          <div className="mb-4">
            <h6 style={{ color: '#2E7D32', borderBottom: '1px solid #81C784', paddingBottom: '5px' }}>
              Informations Personnelles
            </h6>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">LastName</label>
                <input
                  type="text"
                  className="form-control"
                  value={profileData.lastName}
                  readOnly
                  style={{ backgroundColor: '#F5F5F5' }}
                />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">FirstName</label>
                <input
                  type="text"
                  className="form-control"
                  value={profileData.firstName}
                  readOnly
                  style={{ backgroundColor: '#F5F5F5' }}
                />
              </div>
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Email</label>
                <input
                  type="text"
                  className="form-control"
                  value={profileData.email}
                  readOnly
                  style={{ backgroundColor: '#F5F5F5' }}
                />
              </div>
         
            </div>
            <div className="mb-3">
              <label className="form-label">Adresse</label>
              <input
                type="text"
                className="form-control"
                value={profileData.adresse}
                readOnly
                style={{ backgroundColor: '#F5F5F5' }}
              />
            </div>
          </div>
          <form encType='multipart/form-data'>
         
            {/* Affichage des compétences avec boutons d'édition */}
            <div className="mb-4">
              <h6 style={{ color: '#2E7D32', borderBottom: '1px solid #81C784', paddingBottom: '5px' }}>
                Mes Compétences
              </h6>
              {profileData.skill.length > 0 ? (
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Titre</th>
                         <th>Description</th>
                        <th>Level</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profileData?.skill?.map((comp, index) => (
                        <tr key={index}>
                          <td>{comp.titre}</td>
                          <td>{comp.description}</td>
                              <td>{comp.level}</td>
                          <td>
                            <button
                              className="btn btn-sm btn-primary me-2"
                              onClick={(e) => startEditingCompetence(e,comp)}
                            >
                              Modifier
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                          onClick={(e) => deleteSkill(e,comp._id)}
                            >
                              Supprimer
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>Aucune compétence enregistrée</p>
              )}
            </div>
            {/* Formulaire d'édition/ajout de compétence */}
            <div className="mb-4">
              <h6 style={{ color: '#2E7D32', borderBottom: '1px solid #81C784', paddingBottom: '5px' }}>
                {editSkill ? 'Modifier une Compétence' : 'Ajouter une Compétence'}
              </h6>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Titre</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newskill.titre}
                    onChange={(e) => setNewskill({...newskill, titre: e.target.value})}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Description</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newskill.description}
                    onChange={(e) => setNewskill({...newskill, description: e.target.value})}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Level</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newskill.level}
                    onChange={(e) => setNewskill({...newskill, level: e.target.value})}
                  />
                </div>
              </div>
              <div className="d-flex justify-content-between">
                {editSkill ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-success"
                     onClick={updateSkill}
                    >
                      Enregistrer
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={cancelEditing}
                    >
                      Annuler
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={addSkill}
                  >
                    Ajouter Compétence
                  </button>
                )}
              </div>
            </div>
            {/* Affichage des certifications avec boutons d'édition */}
            <div className="mb-4">
              <h6 style={{ color: '#2E7D32', borderBottom: '1px solid #81C784', paddingBottom: '5px' }}>
                Mes Certifications
              </h6>
              {profileData?.certification?.length > 0 ? (
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>company</th>
                        <th>description</th>
                        <th>Date d'obtention</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profileData?.certification?.map((cert, index) => (
                        <tr key={index}>
                          <td>{cert.company}</td>
                          <td>{cert.description}</td>
                          <td>{cert.datereception}</td>
                          <td>
                            <button
                              className="btn btn-sm btn-primary me-2"
                              onClick={(e) => startEditingCertification(e,cert)}
                            >
                              Modifier
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => deleteCertification(cert._id)}
                            >
                              Supprimer
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>Aucune certification enregistrée</p>
              )}
            </div> 
            {/* Formulaire d'édition/ajout de certification */}
      <div className="mb-4">
              <h6 style={{ color: '#2E7D32', borderBottom: '1px solid #81C784', paddingBottom: '5px' }}>
                {editingCertification ? 'Modifier une Certification' : 'Ajouter une Certification'}
              </h6>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Nom de la certification</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newCertification.name}
                    onChange={(e) => setNewCertification({...newCertification, name: e.target.value})}
                  />
                </div>
                   <div className="col-md-6 mb-3">
                  <label className="form-label">company de la certification</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newCertification.company}
                    onChange={(e) => setNewCertification({...newCertification, company: e.target.value})}
                  />
                </div>
                   <div className="col-md-6 mb-3">
                  <label className="form-label">description de la certification</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newCertification.description}
                    onChange={(e) => setNewCertification({...newCertification, description: e.target.value})}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Date d'obtention</label>
                  <input
                    type="date"
                    className="form-control"
                    value={newCertification.datereception}
                    onChange={(e) => setNewCertification({...newCertification, datereception: e.target.value})}
                  />
                </div>
              </div>
              <div className="d-flex justify-content-between">
                {editingCertification ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-success"
                      onClick={updateCertification}
                    >
                      Enregistrer
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                    //  onClick={cancelEditing}
                    >
                      Annuler
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={addCertification}
                  >
                    Ajouter Certification
                  </button>
                )}
              </div>
            </div>
            {/* Affichage des formations avec boutons d'édition */}
             <div className="mb-4">
              <h6 style={{ color: '#2E7D32', borderBottom: '1px solid #81C784', paddingBottom: '5px' }}>
                Mes Formations
              </h6>
              {profileData.education.length > 0 ? (
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Formation</th>
                        <th>Date</th>
                        <th>Organisme</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profileData?.education?.map((educ, index) => (
                        <tr key={index}>
                          <td>{educ.titre}</td>
                          <td>{educ.datereception}</td>
                          <td>{educ.institution}</td>
                          <td>
                            <button
                              className="btn btn-sm btn-primary me-2"
                              onClick={(e) => starteditingEducation(e,educ)}
                            >
                              Modifier
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => deleteEducation(educ._id)}
                            >
                              Supprimer
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>Aucune formation enregistrée</p>
              )}
            </div> 
            {/* Formulaire d'édition/ajout de formation */}
             <div className="mb-4">
              <h6 style={{ color: '#2E7D32', borderBottom: '1px solid #81C784', paddingBottom: '5px' }}>
                {editingEducation ? 'Modifier une Formation' : 'Ajouter une Formation'}
              </h6>
              <div className="row">
                <div className="col-md-4 mb-3">
                  <label className="form-label">Nom de la formation</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newEducation.titre}
                    onChange={(e) => setNewEducation({...newEducation, titre: e.target.value})}
                  />
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label">Date d'obtention</label>
                  <input
                    type="date"
                    className="form-control"
                    value={newEducation.datereception}
                    onChange={(e) => setNewEducation({...newEducation, datereception: e.target.value})}
                  />
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label">Organisme</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newEducation.institution}
                    onChange={(e) => setNewEducation({...newEducation, institution: e.target.value})}
                  />
                </div>
              </div>
              <div className="d-flex justify-content-between">
                {editingEducation ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-success"
                      onClick={updateEducation}
                    >
                      Enregistrer
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                    //  onClick={cancelEditing}
                    >
                      Annuler
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={addEducation}
                  >
                    Ajouter Formation
                  </button>
                )}
              </div>
            </div> 
            {/* Affichage des expériences avec boutons d'édition */}
           { <div className="mb-4">
              <h6 style={{ color: '#2E7D32', borderBottom: '1px solid #81C784', paddingBottom: '5px' }}>
                Mes Expériences
              </h6>
              {profileData?.experience?.length > 0 ? (
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Expérience</th>
                        <th>Entreprise</th>
                        <th>Période</th>
                        <th>Description</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profileData?.experience?.map((exp, index) => (
                        <tr key={index}>
                          <td>{exp.titre}</td>
                          <td>{exp.company}</td>
                          <td>{exp.dateStart-exp.dateEnd}</td>
                          <td>{exp.description}</td>
                          <td>{exp.role}</td>
                          <td>
                            <button
                              className="btn btn-sm btn-primary me-2"
                              onClick={(e) => startEditingExperience(e,exp)}
                            >
                              Modifier
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => deleteExperience(exp._id)}
                            >
                              Supprimer
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>Aucune expérience enregistrée</p>
              )}
            </div>}
            {/* Formulaire d'édition/ajout d'expérience */}
            <div className="mb-4">
              <h6 style={{ color: '#2E7D32', borderBottom: '1px solid #81C784', paddingBottom: '5px' }}>
                {editingExperience ? 'Modifier une Expérience' : 'Ajouter une Expérience'}
              </h6>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Nom de l'expérience</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newExperience.titre}
                    onChange={(e) => setNewExperience({...newExperience, titre: e.target.value})}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Entreprise</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newExperience.company}
                    onChange={(e) => setNewExperience({...newExperience, company: e.target.value})}
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Date de début</label>
                  <input
                    type="date"
                    className="form-control"
                    value={newExperience.dateStart}
                    onChange={(e) => setNewExperience({...newExperience, dateStart: e.target.value})}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Date de fin</label>
                  <input
                    type="date"
                    className="form-control"
                    value={newExperience.dateEnd}
                    onChange={(e) => setNewExperience({...newExperience, dateEnd: e.target.value})}
                  />
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  value={newExperience.description}
                  onChange={(e) => setNewExperience({...newExperience, description: e.target.value})}
                  rows="3"
                />
              </div>
              <div className="d-flex justify-content-between">
                {editingExperience ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-success"
                      onClick={updateExperiece}
                    >
                      Enregistrer
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                     // onClick={cancelEditing}
                    >
                      Annuler
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={addExperience}
                  >
                    Ajouter Expérience
                  </button>
                )}
              </div>
            </div> 
            <button
              type='submit'
              className='btn w-100'
              style={{
                fontSize: '16px',
                padding: '12px',
                backgroundColor: '#4CAF50',
                borderColor: '#4CAF50',
                color: 'white',
                fontWeight: '600',
                borderRadius: '8px',
                marginTop: '15px',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#388E3C'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#4CAF50'}
            >
              Modifier Profil
            </button>
          </form>
        </div>
      </div>
    </div>

  )
}

export default Myaccount
