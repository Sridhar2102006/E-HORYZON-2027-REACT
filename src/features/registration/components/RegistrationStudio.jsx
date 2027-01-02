import { KEC_DEPARTMENTS } from '../../../config/eventsData';
import { DigitalReceipt } from '../../billing/DigitalReceipt';
import { useRegistrationForm } from '../hooks/useRegistrationForm';

export function RegistrationStudio({ event: ev, selectedTheme, onUpiPreview, onWhatsappPreview }) {
  const {
    participationType,
    step,
    setStep,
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
    registrationResult,
    issuedReceipt,
    receiptLookupError,
    refreshLiveReceipt,
    qrRects,
    minTeam,
    minExtra,
    maxExtra,
    memberCount,
    totalFee,
    selectType,
    setTeamSize,
    goToDetails,
    goToPayment,
    addMember,
    removeMember,
    updateMember,
    handleSubmit,
    handleReset
  } = useRegistrationForm(ev, selectedTheme);

  const isTiered = ev.feeType === 'tiered';
  const activeUnitFee = participationType === 'inter' && ev.interFee ? ev.interFee : ev.fee;
  const feeUnitLabel = isTiered
    ? 'tiered by format'
    : ev.feeType === 'team'
      ? 'per team'
      : ev.interFee
        ? `KEC ₹${ev.fee} / Inter ₹${ev.interFee}`
        : 'per member';
  const feeCalcLabel = isTiered
    ? memberCount <= 1
      ? 'Solo / Individual (1 member)'
      : memberCount === 2
        ? 'Duet / Duo (2 members)'
        : memberCount <= 5
          ? `Group / Team (${memberCount} members · up to 5)`
          : `Group / Team (${memberCount} members: ₹250 + ${memberCount - 5} × ₹50)`
    : ev.feeType === 'team'
      ? `Flat team fee (${memberCount} ${memberCount === 1 ? 'member' : 'members'})`
      : `${memberCount} ${memberCount === 1 ? 'member' : 'members'} × ₹${activeUnitFee}`;
  const isConfirmed = Boolean(successMessage);
  const teamChoices = Array.from({ length: Math.max(1, ev.maxTeam - minTeam + 1) }, (_, i) => minTeam + i);
  const tieredTier = memberCount <= 1 ? 'solo' : memberCount === 2 ? 'duo' : memberCount <= 5 ? 'group5' : 'group15';
  const isOpenTalent = /open talent/i.test(selectedTheme || '');
  const isDanceSegment = /dance/i.test(selectedTheme || '');
  const formatLabels = isOpenTalent
    ? { solo: 'Individual (₹100)', duo: 'Team 2 (₹200)', group5: 'Team 3–5 (₹250)', group15: 'Team 6–15 (+₹50/extra)' }
    : isDanceSegment
      ? { solo: 'Solo (₹100)', duo: 'Duo (₹200)', group5: 'Group 3–5 (₹250)', group15: 'Group 6–15 (+₹50/extra)' }
      : { solo: 'Solo (₹100)', duo: 'Duet (₹200)', group5: 'Group 3–5 (₹250)', group15: 'Group 6–15 (+₹50/extra)' };

  return (
    <section className="reg-card" id="registration" aria-labelledby="reg-heading">
      <div className="reg-header">
        <div>
          <h2 id="reg-heading">Registration</h2>
          <p id="reg-sub">
            {isConfirmed
              ? 'Registration recorded — community access unlocked below.'
              : 'Complete the three steps below to register and unlock WhatsApp group access.'}
          </p>
        </div>
        <div className="reg-price" id="reg-fee-badge">
          <strong>{isTiered ? '₹100+' : `₹${activeUnitFee}`}</strong>
          <small>{feeUnitLabel}</small>
        </div>
      </div>

      {!isConfirmed && (
        <ol className="reg-steps" aria-label="Registration progress">
          <li className={step === 1 ? 'active' : step > 1 ? 'done' : ''} aria-current={step === 1 ? 'step' : undefined}>
            <b>01</b>Participation
          </li>
          <li className={step === 2 ? 'active' : step > 2 ? 'done' : ''} aria-current={step === 2 ? 'step' : undefined}>
            <b>02</b>Details
          </li>
          <li className={step === 3 ? 'active' : ''} aria-current={step === 3 ? 'step' : undefined}>
            <b>03</b>Payment
          </li>
        </ol>
      )}

      {!isConfirmed && step === 1 && (
        <div className="reg-step-panel">
          <fieldset className="reg-fieldset">
            <legend className="reg-legend">
              Participation type <span className="reg-req">*</span>
            </legend>
            <label className={`reg-option${participationType === 'intra' ? ' is-checked' : ''}`}>
              <input
                type="radio"
                name="collegeType"
                value="intra"
                checked={participationType === 'intra'}
                onChange={() => selectType('intra')}
              />
              <span>
                <strong>Intra-College (KEC)</strong>
                <small>Kongu Engineering College students · @kongu.edu email required</small>
              </span>
            </label>

            <label
              className={`reg-option${participationType === 'inter' ? ' is-checked' : ''}${ev.intraOnly ? ' is-disabled' : ''}`}
              title={ev.intraOnly ? 'This event is Intra-College (KEC) only' : undefined}
            >
              <input
                type="radio"
                name="collegeType"
                value="inter"
                checked={participationType === 'inter'}
                disabled={ev.intraOnly}
                onChange={() => selectType('inter')}
              />
              <span>
                <strong>Inter-College</strong>
                <small>
                  {ev.intraOnly ? 'Restricted to Kongu Engineering College students only' : 'Students from other institutions'}
                </small>
              </span>
            </label>
          </fieldset>

          {ev.maxTeam > 1 && !isTiered && (
            <fieldset className="reg-fieldset">
              <legend className="reg-legend">Team size</legend>
              <div className="reg-segment" role="group" aria-label="Select team size">
                {teamChoices.map((size) => (
                  <label key={size}>
                    <input
                      type="radio"
                      name="teamSize"
                      value={size}
                      checked={memberCount === size}
                      onChange={() => setTeamSize(size)}
                    />
                    <span>{size === 1 ? 'Individual' : `${size} members`}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {isTiered && (
            <fieldset className="reg-fieldset">
              <legend className="reg-legend">Performance format &amp; team size (max {ev.maxTeam})</legend>
              <div className="reg-segment" role="group" aria-label="Select performance format">
                <label>
                  <input type="radio" name="talentiaTier" checked={tieredTier === 'solo'} onChange={() => setTeamSize(1)} />
                  <span>{formatLabels.solo}</span>
                </label>
                <label>
                  <input type="radio" name="talentiaTier" checked={tieredTier === 'duo'} onChange={() => setTeamSize(2)} />
                  <span>{formatLabels.duo}</span>
                </label>
                <label>
                  <input type="radio" name="talentiaTier" checked={tieredTier === 'group5'} onChange={() => setTeamSize(Math.min(5, Math.max(3, memberCount)))} />
                  <span>{formatLabels.group5}</span>
                </label>
                <label>
                  <input type="radio" name="talentiaTier" checked={tieredTier === 'group15'} onChange={() => setTeamSize(Math.max(6, memberCount))} />
                  <span>{formatLabels.group15}</span>
                </label>
              </div>
              {memberCount >= 3 && (
                <div className="reg-stepper">
                  <span>Exact team size</span>
                  <div className="reg-stepper-controls">
                    <button type="button" onClick={() => setTeamSize(Math.max(3, memberCount - 1))} disabled={memberCount <= 3}>
                      −
                    </button>
                    <strong>{memberCount} members</strong>
                    <button type="button" onClick={() => setTeamSize(Math.min(ev.maxTeam, memberCount + 1))} disabled={memberCount >= ev.maxTeam}>
                      +
                    </button>
                  </div>
                </div>
              )}
            </fieldset>
          )}

          <div className="reg-total">
            <p>
              <strong>Registration total</strong>
              <span className="reg-fee-calc">{feeCalcLabel}</span>
            </p>
            <output className="reg-amount" aria-live="polite">
              ₹{totalFee}
            </output>
          </div>

          {isTiered && !selectedTheme && (
            <p className="ptype-hint" id="talentia-segment-hint">
              Please select a segment (Singing, Dance, or Open Talent Showcase) on the left to continue.
            </p>
          )}

          <button
            type="button"
            className="reg-primary-btn"
            id="next-step-1"
            disabled={!participationType || (isTiered && !selectedTheme)}
            onClick={goToDetails}
          >
            <span>Continue to details</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}

      {!isConfirmed && step === 2 && (
        <div className="reg-step-panel">
          <div className="reg-form">
            <div className="reg-grid">
              <div className={`reg-field full${errors.teamName ? ' has-error' : ''}`} id="field-team-name">
                <label htmlFor="team-name">
                  Team / Group Name <span className="reg-req">*</span>
                </label>
                <input
                  className="reg-input"
                  id="team-name"
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Enter team or group name"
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

                {isIntra ? (
                  <div className="reg-field">
                    <label htmlFor="lead-college-fixed">College Name</label>
                    <input
                      className="reg-input"
                      id="lead-college-fixed"
                      type="text"
                      value="Kongu Engineering College"
                      readOnly
                    />
                  </div>
                ) : (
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
                    placeholder="10-digit mobile number"
                    required
                  />
                  <span className="reg-field-error">Enter a valid 10-digit mobile number.</span>
                </div>

                <div className={`reg-field full${errors.leadEmail ? ' has-error' : ''}`} id="field-lead-email">
                  <label htmlFor="lead-email" id="lead-email-label">
                    {isIntra ? 'Email ID (must be @kongu.edu)' : 'Email ID'} <span className="reg-req">*</span>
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
                      Team Members ({memberCount} / {ev.maxTeam})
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
                        <button
                          type="button"
                          className="reg-remove-btn"
                          disabled={members.length <= minExtra}
                          onClick={() => removeMember(idx)}
                        >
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

            <div className="reg-total">
              <p>
                <strong>Registration total</strong>
                <span className="reg-fee-calc">{feeCalcLabel}</span>
              </p>
              <output className="reg-amount">₹{totalFee}</output>
            </div>

            <button type="button" className="reg-primary-btn" id="next-step-2" onClick={goToPayment}>
              <span>Review payment</span>
              <span aria-hidden="true">→</span>
            </button>
            <button type="button" className="reg-secondary-btn" onClick={() => setStep(1)}>
              ← Back to participation
            </button>
          </div>
        </div>
      )}

      {!isConfirmed && step === 3 && (
        <form className="reg-form" id="reg-form" noValidate onSubmit={handleSubmit}>
          <div className="reg-review" aria-label="Registration review">
            <div className="reg-review-row">
              <span>Event</span>
              <strong>{ev.title}</strong>
            </div>
            <div className="reg-review-row">
              <span>Participation</span>
              <strong>{isIntra ? 'Intra-College (KEC)' : 'Inter-College'}</strong>
            </div>
            <div className="reg-review-row">
              <span>Team size</span>
              <strong>
                {memberCount} {memberCount === 1 ? 'member' : 'members'} ({teamName})
              </strong>
            </div>
            <div className="reg-review-row">
              <span>Team lead</span>
              <strong>{leadName}</strong>
            </div>
            {selectedTheme && (
              <div className="reg-review-row">
                <span>Selected track</span>
                <strong>{selectedTheme}</strong>
              </div>
            )}
          </div>

          <div className="reg-total">
            <p>
              <strong>Total to pay</strong>
              <span className="reg-fee-calc">{feeCalcLabel}</span>
            </p>
            <output className="reg-amount">₹{totalFee}</output>
          </div>

          <div className="reg-payment">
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
                Scan the QR or tap Pay using UPI App, then upload your payment screenshot below.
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
              <span className="reg-field-error">Please attach your payment screenshot to complete submission.</span>
            </div>

            <button type="submit" className="reg-primary-btn">
              <span>Submit Registration</span>
              <span aria-hidden="true">→</span>
            </button>
            <button type="button" className="reg-secondary-btn" onClick={() => setStep(2)}>
              ← Back to details
            </button>
          </div>
        </form>
      )}

      {isConfirmed && (
        <div className="reg-confirmed" id="reg-success" aria-live="polite">
          <div className="reg-confirmed-mark" aria-hidden="true">
            ✓
          </div>
          <h3>You&apos;re registered.</h3>
          <p id="reg-success-copy">{successMessage}</p>

          <div className="reg-review">
            <div className="reg-review-row">
              <span>Registration ID</span>
              <strong>{registrationResult?.registrationCode || registrationResult?.registrationId || 'Preview'}</strong>
            </div>
            <div className="reg-review-row">
              <span>Payment status</span>
              <strong>
                {registrationResult?.mode === 'live'
                  ? registrationResult?.paymentStatus || registrationResult?.status || 'PENDING'
                  : 'Preview confirmed'}
              </strong>
            </div>
            <div className="reg-review-row">
              <span>Amount</span>
              <strong>₹{totalFee}</strong>
            </div>
          </div>

          {registrationResult?.mode === 'live' && !issuedReceipt && (
            <div style={{ margin: '14px 0' }}>
              <button type="button" className="reg-primary-btn" onClick={refreshLiveReceipt}>
                <span>Check Payment &amp; Receipt Status</span>
                <span aria-hidden="true">→</span>
              </button>
              {receiptLookupError && <p style={{ color: '#fca5a5', marginTop: 8 }}>{receiptLookupError}</p>}
            </div>
          )}

          {issuedReceipt?.bill && (
            <DigitalReceipt
              bill={issuedReceipt.bill}
              items={issuedReceipt.items}
              verifyUrl={issuedReceipt.verifyUrl}
              registrationCode={registrationResult?.registrationCode}
              email={leadEmail}
            />
          )}

          <div className="reg-invite-unlock">
            <span className="reg-invite-tag">WhatsApp group access unlocked</span>
            <strong>Official {ev.title} WhatsApp Group</strong>
            <p>Your confirmed registration unlocks access to event updates and coordinator announcements.</p>
            <button type="button" className="reg-primary-btn" id="ev-whatsapp-unlocked-btn" onClick={() => onWhatsappPreview?.(ev)}>
              <span>Join WhatsApp group</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <button type="button" className="reg-secondary-btn" id="reg-reset-btn" onClick={handleReset}>
            Register another entry
          </button>
        </div>
      )}

      {!isConfirmed && (
        <div className="reg-lock-note" id="lock-info">
          <span className="reg-lock-icon" aria-hidden="true" />
          <span>WhatsApp group access is unlocked only after registration and payment confirmation.</span>
        </div>
      )}
    </section>
  );
}
