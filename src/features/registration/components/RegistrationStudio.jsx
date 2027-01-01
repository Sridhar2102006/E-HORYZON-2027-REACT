import { KEC_DEPARTMENTS } from '../../../config/eventsData';
import { useRegistrationForm } from '../hooks/useRegistrationForm';

export function RegistrationStudio({ event: ev, selectedTheme, onUpiPreview }) {
  const {
    participationType,
    isIntra,
    teamName,
    setTeamName,
    leadName,
    setLeadName,
    leadRoll,
    setLeadRoll,
    leadCollege,
    setLeadCollege,
    leadDeptSelect,
    setLeadDeptSelect,
    leadDeptText,
    setLeadDeptText,
    leadYear,
    setLeadYear,
    leadMobile,
    setLeadMobile,
    leadEmail,
    setLeadEmail,
    members,
    paymentFiles,
    setPaymentFiles,
    errors,
    setErrors,
    successMessage,
    qrRects,
    maxExtra,
    memberCount,
    totalFee,
    selectType,
    addMember,
    removeMember,
    updateMember,
    handleSubmit,
    handleReset
  } = useRegistrationForm(ev, selectedTheme);

  const feeBadgeLabel = ev.feeType === 'team' ? `₹${ev.fee} / team` : `₹${ev.fee} / member`;

  return (
    <section className="reg-card" aria-labelledby="reg-heading">
      <div className="reg-header">
        <div>
          <h2 id="reg-heading">Event Registration</h2>
          <p id="reg-sub">Select your participation type below to unlock the registration form.</p>
        </div>
        <span className="reg-fee-badge" id="reg-fee-badge">
          {feeBadgeLabel}
        </span>
      </div>

      <label className="reg-label">
        Participation Type <span className="reg-req">*</span> (Select First)
      </label>
      <div className="ptype-grid" role="group" aria-label="Participation Type">
        <button
          type="button"
          className={`ptype-btn${participationType === 'intra' ? ' active' : ''}`}
          id="btn-intra"
          onClick={() => selectType('intra')}
        >
          Intra-College (KEC)
        </button>
        <button
          type="button"
          className={`ptype-btn${participationType === 'inter' ? ' active' : ''}`}
          id="btn-inter"
          disabled={ev.intraOnly}
          title={ev.intraOnly ? 'This event is Intra-College (KEC) only' : undefined}
          onClick={() => selectType('inter')}
        >
          Inter-College
        </button>
      </div>
      <p className="ptype-hint" id="ptype-hint">
        {!participationType
          ? 'Please select your participation type to continue'
          : isIntra
            ? 'Intra-College (KEC) selected — @kongu.edu email required'
            : 'Inter-College selected — enter your college and department details'}
      </p>

      {!participationType && (
        <div className="reg-empty" id="reg-empty">
          Please select <strong>Intra-College</strong> or <strong>Inter-College</strong> above to begin registration
        </div>
      )}

      {participationType && !successMessage && (
        <form className="reg-form" id="reg-form" noValidate onSubmit={handleSubmit}>
          <div className="reg-grid">
            <div className={`reg-field full${errors.teamName ? ' has-error' : ''}`} id="field-team-name">
              <label htmlFor="team-name">
                Team Name <span className="reg-req">*</span>
              </label>
              <input
                className="reg-input"
                id="team-name"
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="Team name / group name"
                required
              />
              <span className="reg-field-error">Please enter a team or group name.</span>
            </div>
          </div>

          <div>
            <div className="reg-section-title">
              <span>Team Lead (You)</span>
              <small id="lead-mode-badge">{isIntra ? 'Intra-College · KEC' : 'Inter-College'}</small>
            </div>
            <div className="reg-grid">
              <div className={`reg-field${errors.leadName ? ' has-error' : ''}`} id="field-lead-name">
                <label htmlFor="lead-name">
                  Full Name <span className="reg-req">*</span>
                </label>
                <input
                  className="reg-input"
                  id="lead-name"
                  type="text"
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  placeholder="Full name"
                  required
                />
                <span className="reg-field-error">Full name is required.</span>
              </div>

              <div className={`reg-field${errors.leadRoll ? ' has-error' : ''}`} id="field-lead-roll">
                <label htmlFor="lead-roll">
                  Roll Number <span className="reg-req">*</span>
                </label>
                <input
                  className="reg-input"
                  id="lead-roll"
                  type="text"
                  value={leadRoll}
                  onChange={(e) => setLeadRoll(e.target.value)}
                  placeholder="Roll number"
                  required
                />
                <span className="reg-field-error">Roll number is required.</span>
              </div>

              {!isIntra && (
                <div className={`reg-field${errors.leadCollege ? ' has-error' : ''}`} id="field-lead-college">
                  <label htmlFor="lead-college">
                    College Name <span className="reg-req">*</span>
                  </label>
                  <input
                    className="reg-input"
                    id="lead-college"
                    type="text"
                    value={leadCollege}
                    onChange={(e) => setLeadCollege(e.target.value)}
                    placeholder="Your college name"
                  />
                  <span className="reg-field-error">College name is required.</span>
                </div>
              )}

              {isIntra ? (
                <div className={`reg-field${errors.leadDeptSelect ? ' has-error' : ''}`} id="field-lead-dept-select">
                  <label htmlFor="lead-dept-select">
                    Department <span className="reg-req">*</span>
                  </label>
                  <select
                    className="reg-select"
                    id="lead-dept-select"
                    value={leadDeptSelect}
                    onChange={(e) => setLeadDeptSelect(e.target.value)}
                  >
                    <option value="">Select department</option>
                    {KEC_DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                  <span className="reg-field-error">Please select your department.</span>
                </div>
              ) : (
                <div className={`reg-field${errors.leadDeptText ? ' has-error' : ''}`} id="field-lead-dept-text">
                  <label htmlFor="lead-dept-text">
                    Department <span className="reg-req">*</span>
                  </label>
                  <input
                    className="reg-input"
                    id="lead-dept-text"
                    type="text"
                    value={leadDeptText}
                    onChange={(e) => setLeadDeptText(e.target.value)}
                    placeholder="Your department"
                  />
                  <span className="reg-field-error">Department is required.</span>
                </div>
              )}

              <div className="reg-field" id="field-lead-year">
                <label htmlFor="lead-year">
                  Year of study <span className="reg-req">*</span>
                </label>
                <select className="reg-select" id="lead-year" value={leadYear} onChange={(e) => setLeadYear(e.target.value)}>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                </select>
              </div>

              <div className={`reg-field${errors.leadMobile ? ' has-error' : ''}`} id="field-lead-mobile">
                <label htmlFor="lead-mobile">
                  Mobile Number <span className="reg-req">*</span>
                </label>
                <input
                  className="reg-input"
                  id="lead-mobile"
                  type="tel"
                  value={leadMobile}
                  onChange={(e) => setLeadMobile(e.target.value)}
                  placeholder="Mobile number"
                  required
                />
                <span className="reg-field-error">Enter a valid 10-digit mobile number.</span>
              </div>

              <div className={`reg-field${errors.leadEmail ? ' has-error' : ''}`} id="field-lead-email">
                <label htmlFor="lead-email" id="lead-email-label">
                  {isIntra ? 'Email ID (must be @kongu.edu)' : 'Email ID (any email)'} <span className="reg-req">*</span>
                </label>
                <input
                  className="reg-input"
                  id="lead-email"
                  type="email"
                  value={leadEmail}
                  onChange={(e) => setLeadEmail(e.target.value)}
                  placeholder={isIntra ? 'your@kongu.edu' : 'your@email.com'}
                  required
                />
                <span className="reg-field-hint" id="lead-email-hint">
                  {isIntra ? 'Use your Kongu Engineering College email' : 'Use your college or personal email'}
                </span>
                <span className="reg-field-error" id="lead-email-error">
                  {isIntra ? 'Enter a valid @kongu.edu email address.' : 'Enter a valid email address.'}
                </span>
              </div>
            </div>
          </div>

          {ev.maxTeam > 1 && (
            <div id="members-block">
              <div className="reg-members-head">
                <div className="reg-section-title" style={{ margin: 0 }}>
                  <span id="members-title">
                    Team Members (total team size up to {ev.maxTeam}, including team lead)
                  </span>
                </div>
                <button
                  type="button"
                  className="reg-add-btn"
                  id="add-member-btn"
                  disabled={members.length >= maxExtra}
                  onClick={addMember}
                >
                  + Add member
                </button>
              </div>
              <div id="members-list">
                {members.map((m, idx) => (
                  <div key={idx} className="reg-member-card">
                    <div className="reg-member-top">
                      <strong>Team Member {idx + 2}</strong>
                      <button type="button" className="reg-remove-btn" onClick={() => removeMember(idx)}>
                        Remove
                      </button>
                    </div>
                    <div className="reg-grid">
                      <div className={`reg-field${errors[`member_${idx}_name`] ? ' has-error' : ''}`}>
                        <label>
                          Full Name <span className="reg-req">*</span>
                        </label>
                        <input
                          className="reg-input"
                          type="text"
                          value={m.name}
                          onChange={(e) => updateMember(idx, 'name', e.target.value)}
                          placeholder="Member full name"
                          required
                        />
                        <span className="reg-field-error">Member name is required.</span>
                      </div>
                      <div className={`reg-field${errors[`member_${idx}_roll`] ? ' has-error' : ''}`}>
                        <label>
                          Roll Number <span className="reg-req">*</span>
                        </label>
                        <input
                          className="reg-input"
                          type="text"
                          value={m.roll}
                          onChange={(e) => updateMember(idx, 'roll', e.target.value)}
                          placeholder="Roll number"
                          required
                        />
                        <span className="reg-field-error">Roll number is required.</span>
                      </div>
                      <div className={`reg-field${errors[`member_${idx}_mobile`] ? ' has-error' : ''}`}>
                        <label>
                          Mobile Number <span className="reg-req">*</span>
                        </label>
                        <input
                          className="reg-input"
                          type="tel"
                          value={m.mobile}
                          onChange={(e) => updateMember(idx, 'mobile', e.target.value)}
                          placeholder="Mobile number"
                          required
                        />
                        <span className="reg-field-error">Mobile number is required.</span>
                      </div>
                      <div className={`reg-field${errors[`member_${idx}_email`] ? ' has-error' : ''}`}>
                        <label>
                          Email ID <span className="reg-req">*</span>
                        </label>
                        <input
                          className="reg-input"
                          type="email"
                          value={m.email}
                          onChange={(e) => updateMember(idx, 'email', e.target.value)}
                          placeholder={isIntra ? 'member@kongu.edu' : 'member@email.com'}
                          required
                        />
                        <span className="reg-field-error">Valid email is required.</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="reg-payment">
            <div>
              <div className="reg-section-title" style={{ margin: '0 0 6px' }}>
                <span>Payment QR</span>
              </div>
              <p className="reg-pay-summary" id="pay-summary">
                {ev.feeType === 'team' ? (
                  <>
                    Scan to pay <strong>₹{totalFee}</strong> (₹{ev.fee} per team · {memberCount}{' '}
                    {memberCount === 1 ? 'member' : 'members'}).
                  </>
                ) : (
                  <>
                    Scan to pay <strong>₹{totalFee}</strong> (₹{ev.fee} × {memberCount}{' '}
                    {memberCount === 1 ? 'member' : 'members'}).
                  </>
                )}
              </p>
            </div>

            <div className="reg-qr-box">
              <div className="reg-qr-frame" id="qr-frame" aria-label="Sample UPI QR code for preview">
                <svg viewBox="0 0 21 21" fill="#111" shapeRendering="crispEdges" aria-hidden="true">
                  {qrRects.map((r, i) => (
                    <rect key={i} x={r.x} y={r.y} width="1" height="1" />
                  ))}
                </svg>
              </div>
              <button type="button" className="reg-upi-btn" id="upi-app-btn" onClick={() => onUpiPreview?.(totalFee)}>
                Pay using UPI App
              </button>
              <p className="reg-upi-note">
                If Google Pay says &ldquo;no payment account registered&rdquo;, the device doesn&apos;t have UPI enabled. Try PhonePe / Paytm / BHIM or set up UPI in GPay.
              </p>
            </div>

            <div className={`reg-field${errors.proof ? ' has-error' : ''}`} id="field-proof">
              <label>
                Upload payment screenshot(s) <span className="reg-req">*</span>
              </label>
              <div className="reg-upload">
                <span className={`reg-upload-name${paymentFiles.length ? ' selected' : ''}`} id="upload-name">
                  {paymentFiles.length ? paymentFiles.map((f) => f.name).join(', ') : 'No files selected'}
                </span>
                <label className="reg-upload-btn" htmlFor="payment-files">
                  Choose files
                </label>
                <input
                  id="payment-files"
                  type="file"
                  accept="image/*,.pdf"
                  multiple
                  onChange={(e) => {
                    const files = [...e.target.files];
                    setPaymentFiles(files);
                    if (files.length) setErrors((prev) => ({ ...prev, proof: false }));
                  }}
                />
              </div>
              <span className="reg-field-error">Please attach your payment screenshot to complete preview submission.</span>
            </div>

            <div className="reg-submit-row">
              <button type="submit" className="reg-submit">
                Submit Registration
              </button>
              <p className="reg-preview-note">
                Design preview · Live payment &amp; backend submission will be enabled with 2027 launch.
              </p>
            </div>
          </div>
        </form>
      )}

      {successMessage && (
        <div className="reg-success" id="reg-success">
          <strong>Registration Preview Recorded</strong>
          <p id="reg-success-copy">{successMessage}</p>
          <div>
            <button type="button" className="ev-back" id="reg-reset-btn" onClick={handleReset}>
              Register another entry
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
