import {
    Activity,
    Clock,
    Rocket,
    AlertTriangle,
    RotateCcw,
    LifeBuoy,
    Target,
    ShieldAlert,
    FileSearch,
    Users,
    ArrowRight,
    CheckCircle2,
    Bug,
    Gauge,
    Eye,
    XCircle,
    GitBranch,
    ClipboardList,
    Megaphone,
    Wrench,
    Search,
    CalendarCheck,
    PenTool,
    ThumbsUp,
    LayoutGrid
} from 'lucide-react';
import './Presentation.css';

const bigNumber = { fontSize: '2.4rem', fontWeight: 800, color: 'var(--purple)', lineHeight: 1, letterSpacing: '-0.03em' };
const smallLabel = { fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 };
const pill = {
    display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
    padding: '0.3rem 0.7rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 600,
    background: 'rgba(124, 58, 237, 0.08)', color: 'var(--purple)', border: '1px solid rgba(124, 58, 237, 0.2)'
};

const weeklyPublishes = [
    { week: 'W38', count: 10, sprint: 'S1' },
    { week: 'W39', count: 21, sprint: 'S1' },
    { week: 'W40', count: 1, sprint: 'S2' },
    { week: 'W41', count: 7, sprint: 'S2' },
    { week: 'W42', count: 0, sprint: 'S3' },
    { week: 'W43', count: 14, sprint: 'S3' }
];

const breaks = [
    { sprint: 'Sprint 1', items: ['Empty download sections', 'Merged constraints'] },
    { sprint: 'Sprint 3', items: ['Broken PDF links', 'Shared toggle bug'] }
];

const nextSteps = ['Pre-deploy review', 'Use host deploy list', 'Log breaks as GitHub issues', 'Prefix fixes with "fix:"'];

// Before vs. after delivery flow for Sprint 4
const oldFlow = ['Edit locally', 'Push straight to main', 'Live right away', 'Find the break later'];
const newFlow = ['Work on dev branch', 'Peer review', 'npm run build + local test', 'Check download links', 'Merge to main', 'Deploy at sprint end'];

// The team's Sprint 4 stance on each metric (Sprint 4 Activities doc)
const sprint4Stance = [
    { icon: Clock, title: 'Lead Time', value: 'Held', note: 'Changes wait for review before deploy' },
    { icon: Rocket, title: 'Deploy Frequency', value: '1 / sprint', note: 'Deploy at the end of each 2-week sprint' },
    { icon: LifeBuoy, title: 'Recovery Time', value: '~2h', note: 'Find, tell the team, fix. Pre-deploy checks shorten it' },
    { icon: RotateCcw, title: 'Rework Rate', value: '~30%', note: 'Peer review sends work back for consistency' },
    { icon: AlertTriangle, title: 'Change Fail Rate', value: '0%', note: 'No production failures. Frontend and files only, no server or DB' }
];

// Part A: six statements sorted by type
const classification = [
    {
        tag: 'SLI', rule: 'A measurement, no target', color: '#3b82f6',
        items: ['% of progress reports that match logged activities (weekly)', 'Average time to generate a progress report (weekly)']
    },
    {
        tag: 'SLO', rule: 'A target, no consequence', color: '#10b981',
        items: ['95% of logged activities show in the portfolio within 1 second', 'Zero earned certs lost after a course is removed', '95% of active listings checked weekly']
    },
    {
        tag: 'SLA', rule: 'A target with a consequence', color: '#f59e0b',
        items: ['Under 95% accurate reports in a month → paying users get the analytics fee refunded']
    }
];

// Who does what when something breaks
const escalationFlow = [
    { icon: Search, label: 'Issue found' },
    { icon: ShieldAlert, label: 'Set severity' },
    { icon: Users, label: 'Commander assigns' },
    { icon: Wrench, label: 'Fixers fix + retest' },
    { icon: Megaphone, label: 'Communicator updates PM' }
];

// Circular gauge showing a target percentage
function Ring({ pct, label }) {
    const r = 54;
    const c = 2 * Math.PI * r;
    return (
        <svg width="150" height="150" viewBox="0 0 140 140" role="img" aria-label={`${pct}% ${label}`}>
            <circle cx="70" cy="70" r={r} fill="none" stroke="rgba(124, 58, 237, 0.15)" strokeWidth="12" />
            <circle
                cx="70" cy="70" r={r} fill="none" stroke="var(--purple)" strokeWidth="12" strokeLinecap="round"
                strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} transform="rotate(-90 70 70)"
            />
            <text x="70" y="78" textAnchor="middle" fontSize="30" fontWeight="800" fill="var(--purple)">{pct}%</text>
        </svg>
    );
}

// 100 dots: the red ones are the error budget (allowed misses)
function BudgetDots({ bad }) {
    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(20, 1fr)', gap: 4, maxWidth: 320, margin: '0 auto' }}>
            {Array.from({ length: 100 }, (_, i) => (
                <span
                    key={i}
                    style={{
                        aspectRatio: '1', borderRadius: '50%',
                        background: i < bad ? '#ef4444' : 'rgba(16, 185, 129, 0.75)'
                    }}
                />
            ))}
        </div>
    );
}

function Sprint4PresentationView() {
    const quickLinks = [
        { id: 'pres-overview', label: 'Overview' },
        { id: 'pres-delivery-metrics', label: 'Delivery Metrics' },
        { id: 'pres-sprint4-process', label: 'How We Ship Now' },
        { id: 'pres-service-levels', label: 'Service Levels' },
        { id: 'pres-escalation-path', label: 'Escalation' },
        { id: 'pres-incident-review', label: 'Incident Review' },
        { id: 'sprint-4-sketches', label: 'Sketches' }
    ];

    // One tile per Sprint 4 deliverable, linking to its section
    const overview = [
        { icon: Activity, value: '5', label: 'Delivery metrics measured', href: '#pres-delivery-metrics' },
        { icon: GitBranch, value: '6', label: 'Steps in our new deploy flow', href: '#pres-sprint4-process' },
        { icon: Target, value: '6', label: 'Statements sorted SLI / SLO / SLA', href: '#pres-service-levels' },
        { icon: Gauge, value: '2', label: 'SLOs with error budgets', href: '#pres-service-levels' },
        { icon: ShieldAlert, value: '3', label: 'Severity levels, 3 roles', href: '#pres-escalation-path' },
        { icon: FileSearch, value: '1', label: 'Incident reviewed, 2 actions', href: '#pres-incident-review' },
        { icon: PenTool, value: '5', label: 'Screen sketches', href: '#sprint-4-sketches' }
    ];

    // Short, glanceable version of each metric + the decision it triggered
    const metrics = [
        { icon: Clock, title: 'Lead Time', value: '~8h', note: 'median', decision: 'Test locally, deploy once verified' },
        { icon: Rocket, title: 'Deploy Frequency', value: '8.8/wk', note: '53 publishes, 5 days', decision: 'Weekly release cycle' },
        { icon: AlertTriangle, title: 'Change Fail Rate', value: '8%', note: '4 of 53', decision: 'Run npm run build before pushing' },
        { icon: RotateCcw, title: 'Rework Rate', value: '9%', note: '5 of 53', decision: 'No direct pushes to main' },
        { icon: LifeBuoy, title: 'Recovery Time', value: '~55m', note: 'median', decision: 'Revert first, then notify team' }
    ];

    const severities = [
        { level: 'SEV 1', color: '#ef4444', what: 'Cannot save or view progress', fix: '1 hour', notify: '2 hours' },
        { level: 'SEV 2', color: '#f59e0b', what: 'Community features down', fix: '8 hours', notify: '1 business day' },
        { level: 'SEV 3', color: '#3b82f6', what: 'Minor visual issues', fix: '5 business days', notify: 'Weekly update' }
    ];

    const roles = [
        { role: 'Incident Commander', name: 'Isaac Padilla', does: 'Runs the response, assigns work, makes the calls' },
        { role: 'Fixers', name: 'Juan, Jonathan, Ricardo', does: '1 to 2 people find and fix the problem' },
        { role: 'Communicator', name: 'Karina Rivera', does: 'Keeps the PM, team, and stakeholders updated' }
    ];

    return (
        <div className="presentation-page-container">
            <nav className="presentation-subnav" aria-label="Presentation Section Navigation">
                {quickLinks.map(link => (
                    <a key={link.id} href={`#${link.id}`} className="presentation-subnav-link">
                        {link.label}
                    </a>
                ))}
            </nav>

            {/* 0. Overview */}
            <section id="pres-overview" className="presentation-section-card">
                <div className="slide-header-block">
                    <div className="slide-badge-pill"><LayoutGrid size={14} /><span>Sprint 4 at a Glance</span></div>
                    <h2 className="slide-title">What We Delivered</h2>
                    <p className="slide-subtitle">We measured how we ship, set service levels, planned for incidents, and sketched the core screens.</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1rem' }}>
                    {overview.map(({ icon: Icon, value, label, href }) => (
                        <a key={label} href={href} className="slide-card" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.9rem', padding: '1.1rem' }}>
                            <div className="slide-card-icon" style={{ flexShrink: 0 }}><Icon size={18} /></div>
                            <div>
                                <div style={{ ...bigNumber, fontSize: '1.9rem' }}>{value}</div>
                                <div style={{ ...smallLabel, color: 'var(--text-primary)', fontWeight: 600 }}>{label}</div>
                            </div>
                        </a>
                    ))}
                </div>
            </section>

            {/* 1. Delivery Metrics */}
            <section id="pres-delivery-metrics" className="presentation-section-card">
                <div className="slide-header-block">
                    <div className="slide-badge-pill"><Activity size={14} /><span>Sprints 1 to 3</span></div>
                    <h2 className="slide-title">Delivery Metrics</h2>
                    <p className="slide-subtitle">All 53 publishes landed on just 5 days: deadline day or the day before.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '1.1rem' }}>
                    {metrics.map(({ icon: Icon, title, value, note, decision }) => (
                        <div className="slide-card" key={title} style={{ textAlign: 'center', padding: '1.5rem 1rem' }}>
                            <div className="slide-card-icon" style={{ margin: '0 auto 0.75rem' }}><Icon size={18} /></div>
                            <div style={bigNumber}>{value}</div>
                            <div style={{ fontWeight: 700, margin: '0.5rem 0 0.15rem', color: 'var(--text-primary)' }}>{title}</div>
                            <div style={smallLabel}>{note}</div>
                            <div style={{ marginTop: '0.9rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(124, 58, 237, 0.15)', fontSize: '0.82rem', color: 'var(--purple)', fontWeight: 600 }}>
                                <CheckCircle2 size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                                {decision}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Weekly publish spikes */}
                <div className="slide-card" style={{ marginTop: '1.5rem', padding: '1.25rem 1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                        <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>Publishes per week</div>
                        <div style={smallLabel}>Spikes = deadline weeks</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.75rem', height: 140 }}>
                        {weeklyPublishes.map(({ week, count, sprint }) => (
                            <div key={week} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
                                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>{count}</span>
                                <div style={{
                                    width: '100%',
                                    height: `${Math.max((count / 21) * 100, 3)}%`,
                                    background: count >= 10 ? 'var(--purple)' : 'rgba(124, 58, 237, 0.3)',
                                    borderRadius: '6px 6px 0 0'
                                }} />
                                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 6 }}>{week}</span>
                                <span style={{ fontSize: '0.7rem', color: 'var(--purple)', fontWeight: 700 }}>{sprint}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* What broke → what changes */}
                <div className="slide-columns-2" style={{ marginTop: '1.5rem' }}>
                    <div className="slide-card" style={{ borderTop: '4px solid #ef4444' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: '#ef4444', marginBottom: '0.9rem' }}>
                            <Bug size={18} /> What broke
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                            {breaks.map(({ sprint, items }) => (
                                <div key={sprint} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                                    <span style={{ fontWeight: 800, fontSize: '0.8rem', color: 'var(--text-primary)', minWidth: 62 }}>{sprint}</span>
                                    {items.map(item => (
                                        <span key={item} style={{ ...pill, background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.3)' }}>{item}</span>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="slide-card" style={{ borderTop: '4px solid #10b981' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: '#10b981', marginBottom: '0.9rem' }}>
                            <Rocket size={18} /> What changes in Sprint 4
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            {nextSteps.map(step => (
                                <span key={step} style={{ ...pill, background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderColor: 'rgba(16, 185, 129, 0.3)' }}>
                                    <CheckCircle2 size={13} /> {step}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 1b. Sprint 4 delivery process */}
            <section id="pres-sprint4-process" className="presentation-section-card">
                <div className="slide-header-block">
                    <div className="slide-badge-pill"><GitBranch size={14} /><span>Sprint 4 Process</span></div>
                    <h2 className="slide-title">How We Ship Now</h2>
                    <p className="slide-subtitle">We moved from pushing straight to live to a pre-deployment review.</p>
                </div>

                {[
                    { title: 'Before (Sprints 1 to 3)', steps: oldFlow, color: '#ef4444', bg: 'rgba(239, 68, 68, 0.08)', border: 'rgba(239, 68, 68, 0.3)', icon: XCircle },
                    { title: 'Now (Sprint 4 on)', steps: newFlow, color: '#10b981', bg: 'rgba(16, 185, 129, 0.08)', border: 'rgba(16, 185, 129, 0.3)', icon: CheckCircle2 }
                ].map(({ title, steps, color, bg, border, icon: Icon }) => (
                    <div key={title} className="slide-card" style={{ marginBottom: '1rem', borderLeft: `4px solid ${color}` }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 800, color, fontSize: '0.9rem', marginBottom: '0.85rem' }}>
                            <Icon size={16} /> {title}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                            {steps.map((step, i) => (
                                <span key={step} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ padding: '0.5rem 0.85rem', borderRadius: 10, background: bg, border: `1px solid ${border}`, fontWeight: 600, fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                                        <span style={{ color, fontWeight: 800, marginRight: 6 }}>{i + 1}</span>{step}
                                    </span>
                                    {i < steps.length - 1 && <ArrowRight size={16} color={color} />}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}

                <h3 style={{ margin: '1.5rem 0 0.85rem', fontSize: '1.15rem', color: 'var(--text-primary)' }}>Where each metric stands for Sprint 4</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '1rem' }}>
                    {sprint4Stance.map(({ icon: Icon, title, value, note }) => (
                        <div className="slide-card" key={title} style={{ textAlign: 'center', padding: '1.25rem 1rem' }}>
                            <div className="slide-card-icon" style={{ margin: '0 auto 0.6rem' }}><Icon size={18} /></div>
                            <div style={{ ...bigNumber, fontSize: '1.8rem' }}>{value}</div>
                            <div style={{ fontWeight: 700, margin: '0.4rem 0 0.25rem', color: 'var(--text-primary)' }}>{title}</div>
                            <div style={smallLabel}>{note}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 2. Service Levels */}
            <section id="pres-service-levels" className="presentation-section-card">
                <div className="slide-header-block">
                    <div className="slide-badge-pill"><Target size={14} /><span>Service Levels</span></div>
                    <h2 className="slide-title">What We Promise Users</h2>
                    <p className="slide-subtitle">Measure it, set a target, budget for misses, and act when the budget runs out.</p>
                </div>

                {/* SLI → SLO → SLA ladder */}
                <div className="slide-columns-3" style={{ marginBottom: '1.75rem' }}>
                    {[
                        { tag: 'SLI', name: 'Measure', color: '#3b82f6', eg: 'Time for an activity to appear in the portfolio' },
                        { tag: 'SLO', name: 'Target', color: '#10b981', eg: '95% appear within 1 second' },
                        { tag: 'SLA', name: 'Promise + consequence', color: '#f59e0b', eg: 'Under 95% accurate reports in a month → refund' }
                    ].map(({ tag, name, color, eg }) => (
                        <div className="slide-card" key={tag} style={{ borderTop: `4px solid ${color}`, textAlign: 'center' }}>
                            <div style={{ fontSize: '1.8rem', fontWeight: 800, color }}>{tag}</div>
                            <div style={{ fontWeight: 700, color: 'var(--text-primary)', margin: '0.2rem 0 0.6rem' }}>{name}</div>
                            <div style={smallLabel}>{eg}</div>
                        </div>
                    ))}
                </div>

                {/* Part A: sort six statements */}
                <h3 style={{ margin: '0 0 0.85rem', fontSize: '1.15rem', color: 'var(--text-primary)' }}>We sorted 6 statements</h3>
                <div className="slide-columns-3" style={{ marginBottom: '1.75rem', alignItems: 'start' }}>
                    {classification.map(({ tag, rule, color, items }) => (
                        <div className="slide-card" key={tag} style={{ borderTop: `4px solid ${color}` }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.2rem' }}>
                                <span style={{ fontSize: '1.4rem', fontWeight: 800, color }}>{tag}</span>
                                <span style={{ ...bigNumber, fontSize: '1.4rem', color }}>{items.length}</span>
                            </div>
                            <div style={{ ...smallLabel, marginBottom: '0.8rem' }}>{rule}</div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {items.map(item => (
                                    <div key={item} style={{ fontSize: '0.86rem', color: 'var(--text-primary)', padding: '0.55rem 0.7rem', borderRadius: 8, background: 'rgba(124, 58, 237, 0.05)', borderLeft: `3px solid ${color}` }}>
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Our two SLOs: gauge + error budget dots */}
                <h3 style={{ margin: '0 0 0.4rem', fontSize: '1.15rem', color: 'var(--text-primary)' }}>Our tracked SLOs</h3>
                <p style={{ ...smallLabel, margin: '0 0 0.85rem' }}>Focused on the users a failure would hit hardest: public visitors and SkillUp users.</p>
                <div className="slide-columns-2">
                    {[
                        { pct: 95, bad: 5, title: 'Activity appears in portfolio < 1 second', who: 'Front-end devs · weekly', how: 'Browser DevTools timing', notice: 'Users logging activities', budget: '5 in 100 may be slow', owner: 'Front-end Lead' },
                        { pct: 97, bad: 3, title: 'Progress report is accurate', who: 'QA team · monthly', how: '100-report QA audit', notice: 'Users tracking improvement', budget: '3 in 100 may be wrong', owner: 'QA Lead' }
                    ].map(({ pct, bad, title, who, how, notice, budget, owner }) => (
                        <div className="slide-card" key={title} style={{ textAlign: 'center', padding: '1.75rem 1.5rem' }}>
                            <div style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.06em', color: 'var(--purple)' }}>SLO</div>
                            <div style={{ display: 'flex', justifyContent: 'center', margin: '0.5rem 0' }}><Ring pct={pct} label={title} /></div>
                            <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>{title}</div>
                            <div style={{ ...smallLabel, marginBottom: '0.75rem' }}>{who}</div>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1.1rem' }}>
                                <span style={pill}><Gauge size={13} /> {how}</span>
                                <span style={pill}><Eye size={13} /> {notice}</span>
                            </div>

                            <BudgetDots bad={bad} />
                            <div style={{ ...smallLabel, margin: '0.6rem 0 1rem' }}>
                                <span style={{ color: '#ef4444', fontWeight: 700 }}>● Error budget:</span> {budget}
                            </div>
                            <span className="slide-badge-pill" style={{ margin: 0, textTransform: 'none' }}>Owner: {owner}</span>
                        </div>
                    ))}
                </div>

                {/* Good vs bad SLO */}
                <div className="slide-columns-2" style={{ marginTop: '1.25rem' }}>
                    <div className="slide-card" style={{ borderLeft: '4px solid #ef4444' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 800, color: '#ef4444', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                            <XCircle size={16} /> NOT AN SLO
                        </div>
                        <div style={{ fontStyle: 'italic', color: 'var(--text-primary)', fontSize: '1.05rem' }}>
                            &ldquo;SkillUp will always generate progress reports quickly.&rdquo;
                        </div>
                        <div style={{ ...smallLabel, marginTop: '0.4rem' }}>Vague, absolute, unmeasurable</div>
                    </div>
                    <div className="slide-card" style={{ borderLeft: '4px solid #10b981' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 800, color: '#10b981', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                            <CheckCircle2 size={16} /> GOOD SLO
                        </div>
                        <div style={{ fontStyle: 'italic', color: 'var(--text-primary)', fontSize: '1.05rem' }}>
                            &ldquo;97% of progress reports are accurate, measured monthly.&rdquo;
                        </div>
                        <div style={{ ...smallLabel, marginTop: '0.4rem' }}>Specific, measurable, not absolute</div>
                    </div>
                </div>

                {/* Policy flow */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
                    {['Budget spent', 'Pause new features', 'Investigate, fix, retest', 'Tell PM within 1 business day'].map((step, i, arr) => (
                        <span key={step} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
                            <span className="slide-badge-pill" style={{ margin: 0, textTransform: 'none', fontSize: '0.9rem', background: i === 0 ? 'rgba(239, 68, 68, 0.12)' : undefined, color: i === 0 ? '#ef4444' : undefined, borderColor: i === 0 ? 'rgba(239, 68, 68, 0.3)' : undefined }}>{step}</span>
                            {i < arr.length - 1 && <ArrowRight size={18} color="var(--purple)" />}
                        </span>
                    ))}
                </div>
            </section>

            {/* 3. Escalation */}
            <section id="pres-escalation-path" className="presentation-section-card">
                <div className="slide-header-block">
                    <div className="slide-badge-pill"><ShieldAlert size={14} /><span>When Things Break</span></div>
                    <h2 className="slide-title">Escalation Path</h2>
                </div>

                <div className="slide-columns-3" style={{ marginBottom: '1.5rem' }}>
                    {severities.map(({ level, color, what, fix, notify }) => (
                        <div className="slide-card" key={level} style={{ borderTop: `4px solid ${color}`, textAlign: 'center' }}>
                            <div style={{ color, fontWeight: 800, fontSize: '1.2rem' }}>{level}</div>
                            <div style={{ ...smallLabel, margin: '0.4rem 0 1rem' }}>{what}</div>
                            <div style={{ ...bigNumber, fontSize: '1.7rem' }}>{fix}</div>
                            <div style={smallLabel}>to start fixing</div>
                            <div style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                                Notify PM: {notify}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Response flow */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                    {escalationFlow.map(({ icon: Icon, label }, i) => (
                        <span key={label} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                            <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem', minWidth: 105 }}>
                                <span className="slide-card-icon" style={{ margin: 0 }}><Icon size={18} /></span>
                                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)', textAlign: 'center' }}>{label}</span>
                            </span>
                            {i < escalationFlow.length - 1 && <ArrowRight size={18} color="var(--purple)" />}
                        </span>
                    ))}
                </div>

                <div className="slide-columns-3">
                    {roles.map(({ role, name, does }) => (
                        <div className="slide-card" key={role} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem', padding: '1.1rem' }}>
                            <div className="slide-card-icon" style={{ flexShrink: 0 }}><Users size={18} /></div>
                            <div>
                                <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{role}</div>
                                <div style={{ fontSize: '0.88rem', color: 'var(--purple)', fontWeight: 600 }}>{name}</div>
                                <div style={{ ...smallLabel, marginTop: '0.3rem' }}>{does}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4. Incident Review */}
            <section id="pres-incident-review" className="presentation-section-card">
                <div className="slide-header-block">
                    <div className="slide-badge-pill"><FileSearch size={14} /><span>Blameless Review</span></div>
                    <h2 className="slide-title">Incident: Broken Download Links</h2>
                    <p className="slide-subtitle">Sprint 3, October 19, 2026. Two buttons pointed to filenames that didn&apos;t exist.</p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.25rem', flexWrap: 'wrap', marginBottom: '1.75rem' }}>
                    <div className="slide-card" style={{ textAlign: 'center', minWidth: 180 }}>
                        <div style={{ ...bigNumber, fontSize: '1.8rem', color: '#ef4444' }}>10:33 PM</div>
                        <div style={smallLabel}>Bad links deployed</div>
                        <code style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>3a554f7</code>
                    </div>
                    <div style={{ textAlign: 'center', color: 'var(--purple)', fontWeight: 800 }}>
                        <ArrowRight size={28} />
                        <div style={{ fontSize: '1.1rem' }}>5 min</div>
                    </div>
                    <div className="slide-card" style={{ textAlign: 'center', minWidth: 180 }}>
                        <div style={{ ...bigNumber, fontSize: '1.8rem', color: '#10b981' }}>10:38 PM</div>
                        <div style={smallLabel}>Links fixed</div>
                        <code style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>4129677</code>
                    </div>
                </div>

                {/* Impact, cause, what went well */}
                <div className="slide-columns-3" style={{ marginBottom: '1.25rem' }}>
                    {[
                        { icon: AlertTriangle, color: '#f59e0b', title: 'Impact', body: 'Two documents could not be downloaded. The rest of the site worked. Unknown if anyone tried while it was broken.' },
                        { icon: Search, color: '#ef4444', title: 'Cause', body: 'Button links did not match the uploaded PDF filenames, and nobody checked them before deploy.' },
                        { icon: ThumbsUp, color: '#10b981', title: 'What went well', body: 'Fixed in the very next commit, 5 minutes later. Only the links changed, not the documents.' }
                    ].map(({ icon: Icon, color, title, body }) => (
                        <div className="slide-card" key={title} style={{ borderTop: `4px solid ${color}` }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, color, marginBottom: '0.5rem' }}>
                                <Icon size={17} /> {title}
                            </div>
                            <p className="slide-card-body" style={{ margin: 0 }}>{body}</p>
                        </div>
                    ))}
                </div>

                {/* Action items */}
                <div className="slide-columns-2">
                    {[
                        { owner: 'Juan Reyna', action: 'Verify every download link before deploying.' },
                        { owner: 'Isaac Padilla', action: 'Review and test on the dev branch before merging to main.' }
                    ].map(({ owner, action }, i) => (
                        <div className="slide-card" key={owner} style={{ display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}>
                            <div className="slide-card-icon" style={{ flexShrink: 0 }}><ClipboardList size={18} /></div>
                            <div>
                                <div style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.06em', color: 'var(--purple)' }}>ACTION {i + 1}</div>
                                <div style={{ fontWeight: 600, color: 'var(--text-primary)', margin: '0.2rem 0 0.5rem' }}>{action}</div>
                                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                                    <span style={pill}><Users size={13} /> {owner}</span>
                                    <span style={pill}><CalendarCheck size={13} /> Due Nov 2, 2026</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
}

export default Sprint4PresentationView;
