import React, { useState, useEffect } from 'react'
import { certificateService } from '../../../services/certificateService'
import { formatDate } from '../../../utils/dateUtils'
import { toast } from 'react-toastify'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import './MyCertificates.css'

export default function MyCertificates() {
  const [certificates, setCertificates] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    certificateService.getMyCertificates()
      .then(r => setCertificates(r.certificates || []))
      .catch(() => toast.error('Failed to load certificates'))
      .finally(() => setLoading(false))
  }, [])

  const handleDownload = async (cert) => {
    const element = document.getElementById(`cert-${cert._id}`);
    const footer = element.querySelector('.cert-card-footer');
    
    footer.style.display = 'none';

    try {
      const canvas = await html2canvas(element, { scale: 3, useCORS: true, backgroundColor: "#ffffff" });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('l', 'mm', 'a4'); 
      pdf.addImage(imgData, 'PNG', 10, 10, 277, 190); 
      pdf.save(`Certificate_${cert.certificateId}.pdf`);
      toast.success('Certificate downloaded!');
    } catch (err) {
      toast.error('Failed to generate PDF');
    } finally {
      // Wapas buttons dikhayein
      footer.style.display = 'flex';
    }
  }

  return (
    <div className="my-certificates">
      <div className="page-header">
        <h1 className="page-title">My Certificates 🏆</h1>
        <div className="cert-count-badge">{certificates.length} certificate{certificates.length !== 1 ? 's' : ''}</div>
      </div>

      {loading ? <div className="certs-loading">Loading...</div> : 
       certificates.length === 0 ? <div className="empty-state">No certificates yet</div> : (
        <div className="certs-grid">
          {certificates.map((cert) => (
            <div id={`cert-${cert._id}`} key={cert._id} className="cert-card">
              <div className="cert-card-header">
                <div className="cert-org">CAMPUSPULSE</div>
                <div className="cert-presents">CERTIFICATE OF ATTENDANCE</div>
              </div>
              <div className="cert-card-body">
                <p style={{fontSize: '14px', marginBottom: '5px'}}>This certifies that</p>
                {/* Yahan User Name add kiya gaya hai */}
                <h2 style={{fontSize: '28px', color: '#2c3e50', fontWeight: 'bold', margin: '10px 0'}}>{cert.user?.name || "Candidate Name"}</h2>
                <p style={{fontSize: '16px'}}>has successfully attended</p>
                <h3 className="cert-event-name">{cert.event?.title}</h3>
                
                <div className="cert-meta">
                  <div className="cert-meta-item">
                    <span className="cert-meta-label">Date</span>
                    <span className="cert-meta-val">{formatDate(cert.event?.date)}</span>
                  </div>
                  <div className="cert-meta-item">
                    <span className="cert-meta-label">Issued</span>
                    <span className="cert-meta-val">{formatDate(cert.issuedDate)}</span>
                  </div>
                  <div className="cert-meta-item">
                    <span className="cert-meta-label">Certificate ID</span>
                    <span className="cert-meta-val cert-id">{cert.certificateId}</span>
                  </div>
                </div>
              </div>
              <div className="cert-card-footer">
                <button className="btn btn-primary btn-sm" onClick={() => handleDownload(cert)}>⬇️ Download PDF</button>
                <button className="btn btn-outline btn-sm" onClick={() => { navigator.clipboard.writeText(cert.certificateId); toast.success('ID Copied!'); }}>📋 Copy ID</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}