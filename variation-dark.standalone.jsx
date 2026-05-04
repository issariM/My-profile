// variation-dark.jsx
// Aesthetic — "Dark" web page.
// Deep ink, warm amber + cyan accents, editorial bones with terminal details.
// Centered max-width, anchor IDs for nav, responsive classnames matching the
// breakpoints in My Profile.html.

const dk_palette = {
  bg: '#0b0c10',
  surface: '#15171c',
  surface2: '#1d2027',
  ink: '#f4f0e8',
  ink2: '#c4c0b6',
  muted: '#7a7868',
  rule: '#262a32',
  amber: '#e8a657',
  amberDim: '#a87a3e',
  cyan: '#7ec3c0',
};

const DK_FONTS = `
  @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Newsreader:ital,wght@0,400;0,500;1,400&family=JetBrains+Mono:wght@400;500&family=Noto+Serif+Thai:wght@400;500;600&display=swap');
  .dk-thai, .dk-thai * { font-family: 'Noto Serif Thai', 'Newsreader', serif !important; }
  html { scroll-behavior: smooth; }
  .dk-shell { max-width: 1180px; margin: 0 auto; }
  .dk-card-hover { transition: transform .25s, border-color .25s, background .25s; }
  .dk-card-hover:hover { transform: translateY(-3px); border-color: #3a3f4a; }
`;

function DKRule({ children }) {
  return (
    <div style={{
      fontFamily: '"JetBrains Mono", monospace', fontSize: 11,
      letterSpacing: '0.22em', textTransform: 'uppercase',
      color: dk_palette.muted, paddingBottom: 14, marginBottom: 28,
      borderBottom: `1px solid ${dk_palette.rule}`,
    }}>{children}</div>
  );
}

function DarkHero({ headlines, name, oneLiner, location }) {
  const [i, setI] = React.useState(0);
  const [phase, setPhase] = React.useState('in');

  React.useEffect(() => {
    let t1, t2, t3;
    const cycle = () => {
      setPhase('in');
      t1 = setTimeout(() => setPhase('hold'), 1000);
      t2 = setTimeout(() => setPhase('out'), 5000);
      t3 = setTimeout(() => setI((v) => (v + 1) % headlines.length), 6000);
    };
    cycle();
    const iv = setInterval(cycle, 6000);
    return () => { clearInterval(iv); clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [headlines.length]);

  const [cursorOn, setCursorOn] = React.useState(true);
  React.useEffect(() => {
    const iv = setInterval(() => setCursorOn((v) => !v), 600);
    return () => clearInterval(iv);
  }, []);

  return (
    <section id="top" className="dk-section" style={{
      position: 'relative', padding: '72px 32px 84px',
      background: `radial-gradient(80% 60% at 70% 0%, #1a1d27 0%, ${dk_palette.bg} 55%)`,
      borderBottom: `1px solid ${dk_palette.rule}`,
    }}>
      <div className="dk-shell">
        <div className="dk-topbar" style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontFamily: '"JetBrains Mono", monospace', fontSize: 11,
          color: dk_palette.muted, letterSpacing: '0.12em',
          paddingBottom: 24, marginBottom: 56,
          borderBottom: `1px solid ${dk_palette.rule}`,
        }}>
          <span>~/issari/profile · main</span>
          <span style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ color: dk_palette.amber }}>● Available</span>
            <span>{location.toUpperCase()}</span>
          </span>
        </div>

        <div className="dk-grid-2" style={{
          display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 64, alignItems: 'center',
        }}>
          <div>
            <div style={{
              fontFamily: '"JetBrains Mono", monospace', fontSize: 12,
              color: dk_palette.cyan, letterSpacing: '0.16em',
              textTransform: 'uppercase', marginBottom: 24,
            }}>who am i ?<span style={{ opacity: cursorOn ? 1 : 0, marginLeft: 6 }}>▍</span></div>

            <h1 className="dk-name" style={{
              fontFamily: '"Newsreader", serif', fontWeight: 400,
              fontSize: 92, lineHeight: 0.92, color: dk_palette.ink,
              margin: '0 0 36px', letterSpacing: '-0.02em',
            }}>
              {name.split(' ').map((w, k) => (
                <span key={k} style={{ display: 'block' }}>{w}</span>
              ))}
            </h1>

            <div style={{
              minHeight: 84, marginBottom: 36,
              display: 'flex', alignItems: 'center', gap: 14,
            }}>
              <span style={{
                fontFamily: '"JetBrains Mono", monospace', color: dk_palette.cyan,
                fontSize: 18,
              }}>↳</span>
              <span className="dk-rotator" style={{
                display: 'inline-block',
                fontFamily: '"Instrument Serif", serif', fontStyle: 'italic',
                fontWeight: 400, fontSize: 52, lineHeight: 1,
                color: dk_palette.amber,
                opacity: phase === 'in' || phase === 'out' ? 0 : 1,
                transform:
                  phase === 'in' ? 'translateY(14px)' :
                  phase === 'out' ? 'translateY(-10px)' : 'translateY(0)',
                transition: 'opacity 1s, transform 1s cubic-bezier(.2,.7,.2,1)',
              }}>{headlines[i]}</span>
            </div>

            <p style={{
              fontFamily: '"Newsreader", serif', fontSize: 21, lineHeight: 1.55,
              color: dk_palette.ink2, maxWidth: 540, margin: 0,
            }}>{oneLiner}</p>
          </div>

          <div className="dk-portrait" style={{ position: 'relative', aspectRatio: '3/4' }}>
            <div style={{
              position: 'absolute', inset: 0, borderRadius: 4,
              background: dk_palette.surface, transform: 'rotate(-1deg)',
              boxShadow: '0 30px 80px -20px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,0.04)',
            }} />
            <div style={{
              position: 'absolute', inset: 12, overflow: 'hidden',
              transform: 'rotate(-1deg)', background: dk_palette.bg,
            }}>
              <img src={(typeof window !== 'undefined' && window.__resources && window.__resources.portrait) || "assets/portrait.jpg"} alt="Issari"
                style={{
                  width: '100%', height: '100%', objectFit: 'cover',
                  filter: 'contrast(1.04) saturate(1.05)',
                }} />
              <div style={{
                position: 'absolute', inset: 0,
                background: `linear-gradient(180deg, transparent 0%, transparent 60%, rgba(11,12,16,0.35) 100%)`,
              }} />
            </div>
            <div style={{
              position: 'absolute', bottom: -24, left: 18, right: 18,
              fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: dk_palette.muted, display: 'flex', justifyContent: 'space-between',
            }}>
              <span>// portrait.jpg</span>
              <span>{location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DarkStory({ paragraphs }) {
  return (
    <section id="story" className="dk-section" style={{
      padding: '88px 32px', borderBottom: `1px solid ${dk_palette.rule}`,
    }}>
      <div className="dk-shell">
        <DKRule>I — The story</DKRule>
        <div className="dk-grid-2" style={{
          display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 56, alignItems: 'start',
        }}>
          <h2 className="dk-h2" style={{
            fontFamily: '"Instrument Serif", serif', fontStyle: 'italic',
            fontWeight: 400, fontSize: 52, lineHeight: 1.05, margin: 0,
            color: dk_palette.ink,
          }}>
            A salesperson is, mostly,<br/>a listener.
          </h2>
          <div>
            {paragraphs.map((p, k) => (
              <p key={k} style={{
                fontFamily: '"Newsreader", serif', fontSize: 20, lineHeight: 1.62,
                color: dk_palette.ink2, margin: '0 0 22px', textWrap: 'pretty',
              }}>
                {k === 0 ? <span style={{
                  fontFamily: '"Instrument Serif", serif', fontSize: 60, float: 'left',
                  lineHeight: 0.85, marginRight: 10, marginTop: 6, color: dk_palette.amber,
                }}>{p[0]}</span> : null}
                {k === 0 ? p.slice(1) : p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DarkWins({ wins }) {
  return (
    <section id="numbers" className="dk-section" style={{
      padding: '88px 32px', background: dk_palette.surface,
      borderBottom: `1px solid ${dk_palette.rule}`,
    }}>
      <div className="dk-shell">
        <DKRule>II — By the numbers</DKRule>
        <div className="dk-grid-3" style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0,
        }}>
          {wins.map((w, k) => (
            <div key={k} style={{
              padding: '36px 28px',
              borderRight: (k % 3 !== 2) ? `1px solid ${dk_palette.rule}` : 'none',
              borderBottom: (k < 3) ? `1px solid ${dk_palette.rule}` : 'none',
            }}>
              <div className="dk-figure" style={{
                fontFamily: '"Instrument Serif", serif', fontSize: 80, lineHeight: 1,
                color: dk_palette.ink, fontStyle: 'italic',
              }}>
                {w.figure}
                {w.unit ? <span style={{
                  fontFamily: '"JetBrains Mono", monospace', fontSize: 12,
                  color: dk_palette.amber, marginLeft: 8, letterSpacing: '0.1em',
                  fontStyle: 'normal',
                }}>{w.unit}</span> : null}
              </div>
              <div style={{
                fontFamily: '"Newsreader", serif', fontSize: 16, lineHeight: 1.4,
                color: dk_palette.ink2, marginTop: 14, maxWidth: 240,
              }}>{w.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DarkTimeline({ timeline }) {
  const [open, setOpen] = React.useState(1); // open the headline Caldic role by default
  const [tab, setTab] = React.useState({}); // per-row tab: 'achievements' | 'responsibilities'

  const getTab = (k) => tab[k] || 'achievements';
  const setRowTab = (k, v) => setTab((s) => ({ ...s, [k]: v }));

  return (
    <section id="career" className="dk-section" style={{
      padding: '88px 32px', borderBottom: `1px solid ${dk_palette.rule}`,
    }}>
      <div className="dk-shell">
        <DKRule>III — Career, in chapters</DKRule>
        {timeline.map((t, k) => {
          const isOpen = open === k;
          const which = getTab(k);
          return (
            <div key={k} style={{
              borderBottom: `1px solid ${dk_palette.rule}`,
            }}>
              {/* clickable header */}
              <div className="dk-row"
                onClick={() => setOpen(isOpen ? -1 : k)}
                style={{
                  cursor: 'pointer', padding: '28px 0',
                  display: 'grid', gridTemplateColumns: '180px 1fr auto', gap: 32, alignItems: 'baseline',
                }}>
                <div className="dk-period" style={{
                  fontFamily: '"JetBrains Mono", monospace', fontSize: 12,
                  letterSpacing: '0.12em', color: dk_palette.cyan, paddingTop: 6,
                }}>{t.period}</div>
                <div>
                  <div style={{
                    fontFamily: '"Newsreader", serif', fontSize: 26, lineHeight: 1.2,
                    color: dk_palette.ink, marginBottom: 6,
                  }}>{t.role}</div>
                  <div style={{
                    fontFamily: '"Instrument Serif", serif', fontStyle: 'italic',
                    fontSize: 19, color: dk_palette.amber,
                  }}>{t.org}</div>
                  {(t.industry || t.location) ? (
                    <div style={{
                      fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
                      letterSpacing: '0.14em', textTransform: 'uppercase',
                      color: dk_palette.muted, marginTop: 8,
                    }}>
                      {t.industry}{t.industry && t.location ? ' · ' : ''}{t.location}
                    </div>
                  ) : null}
                </div>
                <div className="dk-tag" style={{
                  fontFamily: '"Instrument Serif", serif', fontSize: 32,
                  color: dk_palette.amber,
                  transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                  transition: 'transform .4s cubic-bezier(.2,.7,.2,1)',
                  lineHeight: 1, paddingTop: 4,
                }}>+</div>
              </div>

              {/* expanded detail */}
              <div style={{
                maxHeight: isOpen ? 2400 : 0,
                overflow: 'hidden',
                opacity: isOpen ? 1 : 0,
                transition: 'max-height .55s cubic-bezier(.2,.7,.2,1), opacity .35s',
              }}>
                <div style={{ padding: '8px 0 40px' }}>
                  {/* summary */}
                  <p style={{
                    fontFamily: '"Newsreader", serif', fontSize: 19, lineHeight: 1.55,
                    color: dk_palette.ink2, margin: '0 0 28px', maxWidth: 760,
                    fontStyle: 'italic',
                  }}>{t.summary}</p>

                  {/* stats strip */}
                  {t.stats && t.stats.length ? (
                    <div className="dk-grid-3" style={{
                      display: 'grid',
                      gridTemplateColumns: `repeat(${t.stats.length}, 1fr)`,
                      gap: 0, marginBottom: 32,
                      border: `1px solid ${dk_palette.rule}`,
                      background: dk_palette.surface,
                    }}>
                      {t.stats.map((s, j) => (
                        <div key={j} style={{
                          padding: '20px 22px',
                          borderRight: j < t.stats.length - 1 ? `1px solid ${dk_palette.rule}` : 'none',
                        }}>
                          <div style={{
                            fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
                            letterSpacing: '0.18em', textTransform: 'uppercase',
                            color: dk_palette.muted, marginBottom: 8,
                          }}>{s.k}</div>
                          <div style={{
                            fontFamily: '"Instrument Serif", serif', fontSize: 24,
                            color: dk_palette.amber, fontStyle: 'italic', lineHeight: 1.1,
                          }}>{s.v}</div>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {/* tab switch */}
                  {(t.achievements || t.responsibilities) ? (
                    <div style={{
                      display: 'flex', gap: 4, marginBottom: 18,
                      borderBottom: `1px solid ${dk_palette.rule}`,
                    }}>
                      {t.achievements ? (
                        <button onClick={(e) => { e.stopPropagation(); setRowTab(k, 'achievements'); }}
                          style={{
                            background: 'transparent', border: 'none', cursor: 'pointer',
                            padding: '10px 16px',
                            fontFamily: '"JetBrains Mono", monospace', fontSize: 11,
                            letterSpacing: '0.16em', textTransform: 'uppercase',
                            color: which === 'achievements' ? dk_palette.amber : dk_palette.muted,
                            borderBottom: `2px solid ${which === 'achievements' ? dk_palette.amber : 'transparent'}`,
                            marginBottom: -1,
                            transition: 'color .2s, border-color .2s',
                          }}>★ Achievements</button>
                      ) : null}
                      {t.responsibilities ? (
                        <button onClick={(e) => { e.stopPropagation(); setRowTab(k, 'responsibilities'); }}
                          style={{
                            background: 'transparent', border: 'none', cursor: 'pointer',
                            padding: '10px 16px',
                            fontFamily: '"JetBrains Mono", monospace', fontSize: 11,
                            letterSpacing: '0.16em', textTransform: 'uppercase',
                            color: which === 'responsibilities' ? dk_palette.amber : dk_palette.muted,
                            borderBottom: `2px solid ${which === 'responsibilities' ? dk_palette.amber : 'transparent'}`,
                            marginBottom: -1,
                            transition: 'color .2s, border-color .2s',
                          }}>◆ Responsibilities</button>
                      ) : null}
                    </div>
                  ) : null}

                  {/* bullets */}
                  <ul style={{
                    listStyle: 'none', padding: 0, margin: '0 0 24px',
                    maxWidth: 820,
                  }}>
                    {(which === 'achievements' ? t.achievements : t.responsibilities || []).map((line, j) => (
                      <li key={j} style={{
                        display: 'grid', gridTemplateColumns: '24px 1fr', gap: 12,
                        padding: '10px 0',
                        borderBottom: `1px solid ${dk_palette.rule}`,
                      }}>
                        <span style={{
                          fontFamily: '"JetBrains Mono", monospace', fontSize: 11,
                          color: which === 'achievements' ? dk_palette.amber : dk_palette.cyan,
                          letterSpacing: '0.1em', paddingTop: 4,
                        }}>{which === 'achievements' ? '★' : '◆'}</span>
                        <span style={{
                          fontFamily: '"Newsreader", serif', fontSize: 16,
                          lineHeight: 1.55, color: dk_palette.ink2,
                          textWrap: 'pretty',
                        }}>{line}</span>
                      </li>
                    ))}
                  </ul>

                  {/* tags */}
                  {t.tags && t.tags.length ? (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {t.tags.map((tag, j) => (
                        <span key={j} style={{
                          fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
                          letterSpacing: '0.16em', textTransform: 'uppercase',
                          color: dk_palette.muted,
                          padding: '4px 10px', border: `1px solid ${dk_palette.rule}`,
                          borderRadius: 999,
                        }}>{tag}</span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function DarkBeyond({ beyond }) {
  return (
    <section id="beyond" className="dk-section" style={{
      padding: '88px 32px', background: dk_palette.surface,
      borderBottom: `1px solid ${dk_palette.rule}`,
    }}>
      <div className="dk-shell">
        <DKRule>IV — Beyond the spreadsheet</DKRule>
        <h2 className="dk-h2" style={{
          fontFamily: '"Instrument Serif", serif', fontStyle: 'italic',
          fontWeight: 400, fontSize: 52, lineHeight: 1.05, margin: '0 0 48px',
          color: dk_palette.ink, maxWidth: 720,
        }}>
          Since October 2024, three commitments have filled the space between roles.
        </h2>
        <div className="dk-grid-3" style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24,
        }}>
          {beyond.map((b, k) => (
            <article key={k} className="dk-card-hover" style={{
              padding: '32px 28px', background: dk_palette.surface2,
              border: `1px solid ${dk_palette.rule}`, borderRadius: 4,
            }}>
              <div style={{
                fontFamily: '"JetBrains Mono", monospace', fontSize: 11,
                letterSpacing: '0.18em', textTransform: 'uppercase',
                color: dk_palette.cyan, marginBottom: 18,
              }}>0{k+1} · {b.role}</div>
              <h3 style={{
                fontFamily: '"Newsreader", serif', fontSize: 24, fontWeight: 500,
                color: dk_palette.ink, margin: '0 0 14px', lineHeight: 1.2,
              }}>{b.title}</h3>
              <p style={{
                fontFamily: '"Newsreader", serif', fontSize: 16, lineHeight: 1.55,
                color: dk_palette.ink2, margin: 0, textWrap: 'pretty',
              }}>{b.blurb}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function DarkValues({ values }) {
  return (
    <section className="dk-section" style={{
      padding: '88px 32px', borderBottom: `1px solid ${dk_palette.rule}`,
    }}>
      <div className="dk-shell">
        <DKRule>V — How I work</DKRule>
        <div className="dk-grid-3-keep" style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0,
        }}>
          {values.map((v, k) => (
            <div key={k} style={{
              padding: '40px 32px',
              borderRight: (k < values.length - 1) ? `1px solid ${dk_palette.rule}` : 'none',
            }}>
              <div style={{
                fontFamily: '"Instrument Serif", serif', fontSize: 60,
                color: dk_palette.amber, fontStyle: 'italic',
                lineHeight: 1, marginBottom: 20,
              }}>§ {k+1}</div>
              <h3 style={{
                fontFamily: '"Newsreader", serif', fontSize: 22, fontWeight: 500,
                color: dk_palette.ink, margin: '0 0 14px', lineHeight: 1.2,
              }}>{v.title}</h3>
              <p style={{
                fontFamily: '"Newsreader", serif', fontSize: 16, lineHeight: 1.55,
                fontStyle: 'italic', color: dk_palette.ink2, margin: 0,
              }}>{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DarkPersonal({ personal }) {
  const [openHobby, setOpenHobby] = React.useState(0);
  const faith = personal.faith;
  return (
    <section id="personal" className="dk-section" style={{
      padding: '88px 32px', background: dk_palette.surface,
      borderBottom: `1px solid ${dk_palette.rule}`,
    }}>
      <div className="dk-shell">
        <DKRule>VI — Beneath the suit</DKRule>
        <div className="dk-grid-2" style={{
          display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 56, alignItems: 'start',
        }}>
          <div>
            <h2 className="dk-h2" style={{
              fontFamily: '"Instrument Serif", serif', fontStyle: 'italic',
              fontWeight: 400, fontSize: 44, lineHeight: 1.05,
              margin: '0 0 36px', color: dk_palette.ink,
            }}>
              Three pursuits that keep me sharp.
            </h2>
            {personal.hobbies.map((h, k) => {
              const on = openHobby === k;
              return (
                <div key={k} className="dk-row"
                  onClick={() => setOpenHobby(on ? -1 : k)}
                  style={{
                    cursor: 'pointer', padding: '22px 0',
                    borderTop: `1px solid ${dk_palette.rule}`,
                    display: 'grid', gridTemplateColumns: '60px 1fr auto', gap: 24,
                    alignItems: 'baseline',
                  }}>
                  <div className="dk-period" style={{
                    fontFamily: '"JetBrains Mono", monospace', fontSize: 11,
                    color: dk_palette.amber, letterSpacing: '0.16em', paddingTop: 6,
                  }}>0{k + 1}</div>
                  <div>
                    <div style={{
                      fontFamily: '"Newsreader", serif', fontSize: 24,
                      color: dk_palette.ink, marginBottom: on ? 12 : 0,
                    }}>{h.title}</div>
                    <div style={{
                      maxHeight: on ? 120 : 0, overflow: 'hidden', opacity: on ? 1 : 0,
                      transition: 'max-height .4s cubic-bezier(.2,.7,.2,1), opacity .3s',
                    }}>
                      <p style={{
                        fontFamily: '"Newsreader", serif', fontSize: 16,
                        lineHeight: 1.55, fontStyle: 'italic',
                        color: dk_palette.ink2, margin: 0, maxWidth: 540,
                      }}>{h.blurb}</p>
                    </div>
                  </div>
                  <div className="dk-tag" style={{
                    fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
                    letterSpacing: '0.18em', textTransform: 'uppercase',
                    color: dk_palette.cyan, paddingTop: 8,
                  }}>{h.tag}</div>
                </div>
              );
            })}
            <div style={{ borderTop: `1px solid ${dk_palette.rule}` }} />
          </div>

          <aside style={{
            padding: '36px 36px',
            background: dk_palette.bg,
            border: `1px solid ${dk_palette.rule}`,
            borderRadius: 4, position: 'relative',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.03)',
          }}>
            <div style={{
              fontFamily: '"JetBrains Mono", monospace', fontSize: 11,
              letterSpacing: '0.22em', textTransform: 'uppercase',
              color: dk_palette.amber, marginBottom: 14,
            }}>{faith.label} · {faith.reference}</div>
            {faith.intro ? (
              <p style={{
                fontFamily: '"Newsreader", serif', fontSize: 15,
                lineHeight: 1.55, color: dk_palette.ink2,
                margin: '0 0 18px',
              }}>{faith.intro}</p>
            ) : null}
            <div style={{
              fontFamily: '"Instrument Serif", serif',
              fontSize: 60, color: dk_palette.amberDim,
              lineHeight: 0.6, marginBottom: 8,
            }}>“</div>
            {faith.lines.map((l, k) => (
              <p key={k} style={{
                fontFamily: '"Newsreader", serif',
                fontSize: 18, lineHeight: 1.55,
                fontStyle: 'italic', color: dk_palette.ink,
                margin: '0 0 6px',
              }}>{l}</p>
            ))}
            {faith.reference1 ? (
              <div style={{
                marginTop: 8,
                fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
                letterSpacing: '0.2em', textTransform: 'uppercase',
                color: dk_palette.muted,
              }}>— {faith.reference1}</div>
            ) : null}

            {faith.secondVerse ? (
              <div style={{
                marginTop: 26, paddingTop: 18,
                borderTop: `1px solid ${dk_palette.rule}`,
              }}>
                <div style={{
                  fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
                  letterSpacing: '0.22em', textTransform: 'uppercase',
                  color: dk_palette.cyan, marginBottom: 8,
                }}>{faith.secondVerse.label}</div>
                <p style={{
                  fontFamily: '"Newsreader", serif', fontSize: 15,
                  lineHeight: 1.55, fontStyle: 'italic',
                  color: dk_palette.ink2, margin: 0,
                }}>{faith.secondVerse.body}</p>
              </div>
            ) : null}

            {faith.shapesWork ? (
              <div style={{
                marginTop: 22, paddingTop: 18,
                borderTop: `1px solid ${dk_palette.rule}`,
                fontFamily: '"Newsreader", serif', fontSize: 14,
                color: dk_palette.ink2, lineHeight: 1.55,
              }}>{faith.shapesWork}</div>
            ) : null}

            <div style={{
              marginTop: 22, paddingTop: 18,
              borderTop: `1px solid ${dk_palette.rule}`,
              fontFamily: '"Newsreader", serif', fontSize: 13,
              color: dk_palette.muted, lineHeight: 1.5, fontStyle: 'italic',
            }}>{faith.note}</div>
          </aside>
        </div>

        {faith.practice ? (
          <div className="dk-grid-2" style={{
            marginTop: 56,
            display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 40,
            alignItems: 'center',
            paddingTop: 56, borderTop: `1px solid ${dk_palette.rule}`,
          }}>
            <div style={{
              position: 'relative', overflow: 'hidden',
              borderRadius: 4, aspectRatio: '4/5',
              border: `1px solid ${dk_palette.rule}`,
            }}>
              <img src={faith.practice.photo} alt="At Seeker"
                style={{
                  width: '100%', height: '100%', objectFit: 'cover',
                  display: 'block',
                }} />
            </div>
            <div>
              <div style={{
                fontFamily: '"JetBrains Mono", monospace', fontSize: 11,
                letterSpacing: '0.22em', textTransform: 'uppercase',
                color: dk_palette.cyan, marginBottom: 16,
              }}>In practice · {faith.practice.label}</div>
              <h3 style={{
                fontFamily: '"Instrument Serif", serif', fontStyle: 'italic',
                fontSize: 38, color: dk_palette.amber,
                margin: '0 0 18px', lineHeight: 1.05,
              }}>Worship · pray · share.</h3>
              <p style={{
                fontFamily: '"Newsreader", serif', fontSize: 18,
                lineHeight: 1.6, color: dk_palette.ink2, margin: 0,
                textWrap: 'pretty', maxWidth: 560,
              }}>{faith.practice.body}</p>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function DarkSkills({ groups }) {
  return (
    <section className="dk-section" style={{
      padding: '88px 32px', borderBottom: `1px solid ${dk_palette.rule}`,
    }}>
      <div className="dk-shell">
        <DKRule>VII — Tools of the trade</DKRule>
        <div className="dk-grid-2" style={{
          display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px 64px',
        }}>
          {groups.map((g, k) => (
            <div key={k} style={{ paddingBottom: 24, borderBottom: `1px solid ${dk_palette.rule}` }}>
              <div style={{
                fontFamily: '"Instrument Serif", serif', fontStyle: 'italic',
                fontSize: 26, color: dk_palette.amber, marginBottom: 14,
              }}>{g.title}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 4px' }}>
                {g.items.map((it, j) => (
                  <span key={j} style={{
                    fontFamily: '"Newsreader", serif', fontSize: 16,
                    color: dk_palette.ink2,
                  }}>
                    {it}{j < g.items.length - 1 && (
                      <span style={{ color: dk_palette.muted, margin: '0 8px' }}>·</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DarkContact({ me }) {
  return (
    <section id="contact" className="dk-section dk-coda" style={{
      padding: '104px 32px', background: dk_palette.bg,
    }}>
      <div className="dk-shell">
        <DKRule>Coda — Get in touch</DKRule>
        <h2 style={{
          fontFamily: '"Newsreader", serif', fontWeight: 400,
          fontSize: 80, lineHeight: 0.95, margin: '0 0 48px',
          color: dk_palette.ink, letterSpacing: '-0.02em', maxWidth: 900,
        }}>
          If any of this resonated, <em style={{ color: dk_palette.amber }}>write</em>.
        </h2>
        <div className="dk-coda-grid" style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 40,
        }}>
          {[
            ['Email', me.email, `mailto:${me.email}`],
            ['Phone', me.phone, `tel:${me.phone.replace(/\s/g, '')}`],
            ['LinkedIn', me.linkedin, `https://${me.linkedin}`],
            ['Status', me.availability, null],
          ].map(([k, v, href], i) => (
            <div key={i}>
              <div style={{
                fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
                letterSpacing: '0.22em', textTransform: 'uppercase',
                color: dk_palette.muted, marginBottom: 10,
              }}>{k}</div>
              {href ? (
                <a href={href} style={{
                  fontFamily: '"Newsreader", serif', fontSize: 18,
                  color: dk_palette.ink, textDecoration: 'none',
                  borderBottom: `1px solid ${dk_palette.rule}`, paddingBottom: 2,
                  wordBreak: 'break-word',
                }}>{v}</a>
              ) : (
                <div style={{
                  fontFamily: '"Newsreader", serif', fontSize: 18, color: dk_palette.amber,
                }}>● {v}</div>
              )}
            </div>
          ))}
        </div>
        {/* CV download */}
        {me.cvFile ? (
          <div style={{
            marginTop: 64, paddingTop: 32,
            borderTop: `1px solid ${dk_palette.rule}`,
            display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap',
          }}>
            <a href={me.cvFile} download={me.cvFilename || true}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 14,
                padding: '16px 26px',
                background: dk_palette.amber, color: dk_palette.bg,
                fontFamily: '"JetBrains Mono", monospace', fontSize: 11,
                letterSpacing: '0.22em', textTransform: 'uppercase',
                textDecoration: 'none', borderRadius: 2,
                transition: 'transform .2s, background .2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <span style={{ fontSize: 14 }}>↓</span>
              Download CV — PDF
            </a>
            <span style={{
              fontFamily: '"Newsreader", serif', fontStyle: 'italic',
              fontSize: 15, color: dk_palette.ink2,
            }}>Or, the long version on a single page.</span>
          </div>
        ) : null}

        <div style={{
          marginTop: 96, paddingTop: 28,
          borderTop: `1px solid ${dk_palette.rule}`,
          display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
          fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
          letterSpacing: '0.22em', textTransform: 'uppercase',
          color: dk_palette.muted,
        }}>
          <span>$ exit · 0</span>
          <span>{me.location}</span>
          <span>Set in Newsreader & Instrument Serif</span>
        </div>
      </div>
    </section>
  );
}

function DarkMethod({ method }) {
  return (
    <section id="method" className="dk-section" style={{
      padding: '88px 32px', background: dk_palette.surface,
      borderBottom: `1px solid ${dk_palette.rule}`,
    }}>
      <div className="dk-shell">
        <DKRule>V — How I sell</DKRule>
        <h2 style={{
          fontFamily: '"Newsreader", serif', fontWeight: 400,
          fontSize: 56, lineHeight: 1.02, margin: '0 0 22px',
          color: dk_palette.ink, letterSpacing: '-0.02em', maxWidth: 900,
        }}>
          {method.headline.split('Match it precisely.')[0]}
          <em style={{ color: dk_palette.amber, fontFamily: '"Instrument Serif", serif' }}>Match it precisely.</em>
          {method.headline.split('Match it precisely.')[1]}
        </h2>
        <p style={{
          fontFamily: '"Newsreader", serif', fontSize: 19, lineHeight: 1.55,
          color: dk_palette.ink2, margin: '0 0 56px', maxWidth: 720,
        }}>{method.intro}</p>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0,
          border: `1px solid ${dk_palette.rule}`, background: dk_palette.bg,
        }} className="dk-method-grid">
          {method.steps.map((s, k) => (
            <div key={k} className="dk-method-step" style={{
              padding: '32px 28px',
              borderRight: k < method.steps.length - 1 ? `1px solid ${dk_palette.rule}` : 'none',
              position: 'relative',
            }}>
              <div style={{
                fontFamily: '"JetBrains Mono", monospace', fontSize: 11,
                letterSpacing: '0.22em', color: dk_palette.amber,
                marginBottom: 28,
              }}>{s.n}</div>
              <div style={{
                fontFamily: '"Instrument Serif", serif', fontStyle: 'italic',
                fontSize: 30, color: dk_palette.ink, marginBottom: 16,
                lineHeight: 1.05,
              }}>{s.title}</div>
              <p style={{
                fontFamily: '"Newsreader", serif', fontSize: 15, lineHeight: 1.6,
                color: dk_palette.ink2, margin: 0,
              }}>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DarkBio({ bio }) {
  if (!bio) return null;
  return (
    <section id="bio-th" className="dk-section dk-thai" style={{
      padding: '88px 32px', borderBottom: `1px solid ${dk_palette.rule}`,
    }}>
      <div className="dk-shell">
        <DKRule>{bio.label} · {bio.sublabel}</DKRule>
        <div className="dk-bio-grid" style={{
          display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 64,
          alignItems: 'start',
        }}>
          <div>
            <div style={{
              fontFamily: '"Newsreader", serif', fontSize: 44,
              lineHeight: 1.05, color: dk_palette.ink, marginBottom: 12,
              letterSpacing: '-0.01em',
            }}>{bio.name}</div>
            <div style={{
              fontFamily: '"Instrument Serif", serif', fontStyle: 'italic',
              fontSize: 22, color: dk_palette.amber, lineHeight: 1.3,
            }}>{bio.role}</div>
          </div>
          <div style={{
            paddingLeft: 32,
            borderLeft: `1px solid ${dk_palette.rule}`,
          }}>
            {bio.paragraphs.map((p, k) => (
              <p key={k} style={{
                fontFamily: '"Newsreader", serif', fontSize: 19,
                lineHeight: 1.7, color: dk_palette.ink2,
                margin: '0 0 20px', textWrap: 'pretty',
              }}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DarkRadio({ radio }) {
  if (!radio) return null;
  return (
    <section id="radio" className="dk-section" style={{
      padding: '88px 32px', borderBottom: `1px solid ${dk_palette.rule}`,
    }}>
      <div className="dk-shell">
        <DKRule>On the air — {radio.show}</DKRule>
        <div className="dk-grid-2" style={{
          display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 56, alignItems: 'start',
        }}>
          <div>
            <h2 style={{
              fontFamily: '"Newsreader", serif', fontWeight: 400,
              fontSize: 64, lineHeight: 1, margin: '0 0 24px',
              letterSpacing: '-0.02em', color: dk_palette.ink,
            }}>
              <em style={{
                fontFamily: '"Instrument Serif", serif',
                color: dk_palette.amber,
              }}>Craft</em> your health.
            </h2>
            <p style={{
              fontFamily: '"Newsreader", serif', fontSize: 19,
              lineHeight: 1.6, color: dk_palette.ink2,
              margin: '0 0 28px', maxWidth: 540, textWrap: 'pretty',
            }}>{radio.blurb}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {radio.topics.map((t, k) => (
                <span key={k} style={{
                  fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
                  letterSpacing: '0.16em', textTransform: 'uppercase',
                  color: dk_palette.muted,
                  padding: '5px 12px', border: `1px solid ${dk_palette.rule}`,
                  borderRadius: 999,
                }}>{t}</span>
              ))}
            </div>
          </div>
          <div style={{
            border: `1px solid ${dk_palette.rule}`,
            background: dk_palette.surface,
          }}>
            {[
              ['Role', radio.role],
              ['Platform', radio.platform],
              ['Cadence', radio.cadence],
              ['Episodes out', `${radio.episodes} · and counting`],
              ['Launched', radio.launched],
            ].map(([k, v], i) => (
              <div key={i} style={{
                padding: '18px 24px',
                borderBottom: i < 4 ? `1px solid ${dk_palette.rule}` : 'none',
                display: 'grid', gridTemplateColumns: '120px 1fr', gap: 16,
              }}>
                <div style={{
                  fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
                  letterSpacing: '0.2em', textTransform: 'uppercase',
                  color: dk_palette.muted, paddingTop: 4,
                }}>{k}</div>
                <div style={{
                  fontFamily: '"Newsreader", serif', fontSize: 17,
                  color: dk_palette.ink, lineHeight: 1.4,
                }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Recursively resolve a bilingual data tree into the active language.
// A bilingual leaf is { en, th } with no other keys; everything else passes through.
function resolveLang(node, lang) {
  if (node == null) return node;
  if (Array.isArray(node)) return node.map((n) => resolveLang(n, lang));
  if (typeof node === 'object') {
    const keys = Object.keys(node);
    const isBilingual = keys.length === 2 && keys.includes('en') && keys.includes('th')
      && (typeof node.en === 'string' || typeof node.en === 'number')
      && (typeof node.th === 'string' || typeof node.th === 'number');
    if (isBilingual) return node[lang] != null ? node[lang] : node.en;
    const out = {};
    for (const k of keys) out[k] = resolveLang(node[k], lang);
    return out;
  }
  return node;
}

function VariationDark() {
  const [lang, setLang] = React.useState(() => window.LANG || 'en');
  React.useEffect(() => {
    const onChange = () => setLang(window.LANG || 'en');
    window.addEventListener('langchange', onChange);
    return () => window.removeEventListener('langchange', onChange);
  }, []);
  const me = React.useMemo(() => resolveLang(window.ME, lang), [lang]);
  const isThai = lang === 'th';
  return (
    <div lang={lang} style={{
      width: '100%', background: dk_palette.bg, color: dk_palette.ink,
      fontFamily: isThai
        ? '"Noto Serif Thai", "Newsreader", serif'
        : '"Newsreader", serif',
    }}>
      <style>{DK_FONTS}</style>
      <DarkHero headlines={me.headlines} name={me.name} oneLiner={me.oneLiner} location={me.location} />
      <DarkStory paragraphs={me.story} />
      <DarkWins wins={me.wins} />
      <DarkTimeline timeline={me.timeline} />
      <DarkMethod method={me.method} />
      <DarkBeyond beyond={me.beyondWork} />
      <DarkRadio radio={me.radio} />
      <DarkValues values={me.values} />
      <DarkPersonal personal={me.personal} />
      <DarkSkills groups={me.skillGroups} />
      <DarkContact me={me} />
    </div>
  );
}

window.VariationDark = VariationDark;
