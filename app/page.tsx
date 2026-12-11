type LinkItem = {
  label: string;
  href: string;
};

type Paper = {
  title: string;
  status?: string;
  links: LinkItem[];
  authors?: React.ReactNode;
  presentations: React.ReactNode;
  abstract: React.ReactNode;
  appendix?: boolean;
};

const paperCatalog: Paper[] = [
  {
    title: "Management as Rules: Evidence from an adaptive Bayesian questionnaire",
    links: [
      {
        label: "Draft",
        href: "./files/Management_as_Rules.pdf",
      },
    ],
    presentations:
      "CSAE Research Workshop; Oxford Applied Micro Group; Workshop on Frontiers in Measurement and Survey Methods; Empirical Management Conference; Frontiers in Management Research Workshop.",
    abstract: (
      <>
        It is well understood that most organisational practices are communicated
        and understood through rules, but these have traditionally been difficult
        to measure well. This paper develops a novel Bayesian survey method to
        empirically measure the use of managerial rules within organisations. The
        method implements an adaptive survey, incorporating Bayesian optimisation,
        to first understand decision-making in a potentially high-dimensional
        space. It uses the information from this method to then directly ask about
        the rules driving patterns in these decisions. I apply this tool to measure
        the rules used by senior HR managers at Ethiopian firms. Descriptively, I
        find that this measure robustly, positively correlates with firm performance
        and helps explain variation in performance across firms, in addition to more
        traditional measures of firm management. Using quasi-exogenous variation
        from firms&apos; exposure to COVID-19, I further find that while managerial
        rules enhance firm performance, they also reduce resilience to economic
        shocks, suggesting a trade-off in the use of more rigid practices. The
        methods and findings in this paper motivate further research into the causal
        mechanisms underlying the effectiveness of managerial rules, and into
        understanding the factors influencing the heterogeneous adoption of such
        rules across organisations.
      </>
    ),
  },
  {
    title: "Management Style under the Spotlight: Evidence from Studio Vignettes",
    status: "Submitted",
    links: [
      {
        label: "Draft",
        href: "./files/Management_Style_under_the_Spotlight.pdf",
      },
      {
        label: "Appendix",
        href: "./files/Management_Style_under_the_Spotlight_Online_Appendix.pdf",
      },
      { label: "CEPR DP", href: "https://cepr.org/publications/dp21043" },
      {
        label: "VoxDev",
        href: "https://voxdev.org/topic/labour-markets/learning-how-business-done-management-styles-and-labour-market-inclusion",
      },
      {
        label: "VoxEU Podcast",
        href: "https://cepr.org/multimedia/management-under-spotlight",
      },
    ],
    authors: (
      <>
        Joint work with Girum Abebe, {" "}
        <ExternalLink href="https://economics.stanford.edu/people/marcel-fafchamps">Marcel Fafchamps</ExternalLink>,{" "}
        <ExternalLink href="https://sites.google.com/site/michaelrkoelle">Michael Koelle</ExternalLink> and{" "}
        <ExternalLink href="https://www.simonrquinn.com/">Simon Quinn</ExternalLink>
      </>
    ),
    presentations: (
      <>
        City St George&apos;s (University of London)*, 10th CSEF-IGIER
        Symposium on Economics and Institutions, Princeton University*, the NBER
        Organisational Economics Working Group Spring 2025*, King&apos;s College
        London*, Queen&apos;s University (Firms and Inclusive Growth Workshop),
        Imperial College London*, CEPR Symposium*. (* if by coauthor)
      </>
    ),
    abstract: (
      <>
        We introduce a new method for measuring managerial traits of young
        professionals: using management vignettes in a video studio. This method
        — analysed through the lens of a Bayesian hierarchical model — allows us
        to identify four distinct managerial archetypes (which we term
        &lsquo;rule-based&rsquo;, &lsquo;affiliative&rsquo;,
        &lsquo;power-based&rsquo; and &lsquo;discretion-based&rsquo;). We find
        that past labour market exposure (including exposure induced through a
        previous field experiment) correlates strongly with the propensity to act
        as a rule-based manager. We then use the videos to run an incentivised
        experiment with firm managers, to elicit preferences over young
        professionals. Strikingly, we find that firms consistently prefer the
        rule-based managerial style for entry-level managerial positions.
        Empirically, our results highlight an underexplored mechanism for labour
        market exclusion among young professionals. Methodologically, we
        demonstrate the value of controlled vignette scenarios for assessing
        managerial traits. Our findings underscore the importance of managerial
        training in shaping labor market outcomes, and offer new avenues for
        studying the development of managerial talent.
      </>
    ),
  },
  {
    title: "Banking under Conflict: Managers and Organisational Design",
    status: "Submitted",
    links: [
      {
        label: "latest version here",
        href: "./files/Banking_under_Conflict_JMP.pdf",
      },
      {
        label: "Appendix",
        href: "./files/Banking_under_Conflict_Online_Appendix.pdf",
      },
      { label: "CEPR DP", href: "https://cepr.org/publications/dp21511" },
      { label: "CSEF WP", href: "https://www.csef.it/WP/wp782.pdf" },
      {
        label: "MoFiR WP",
        href: "https://docs.dises.univpm.it/web/quaderni/pdfmofir/Mofir198.pdf",
      },
    ],
    authors: (
      <>
        with <ExternalLink href="https://finance.unibocconi.eu/faculty/nicola-limodio">Nicola Limodio</ExternalLink> and{" "}
        <ExternalLink href="https://csef.it/people/luca-picariello/">Luca Picariello</ExternalLink>
      </>
    ),
    presentations: (
      <>
        10th CSEF-IGIER Symposium on Economics and Institutions*, EEA Congress
        2025, CEPR-IMO Workshop (Bocconi), CEPR Governance in a Polarized World
        (POLECONFIN), EBRD Office of the Chief Economist Seminar, CEPR Symposium,
        Working Group in African Political Economy; 8th
        EBRD-CEPR Research Symposium: The Frontiers of finance in emerging
        markets; Groningen internal seminar; SIOE 2026 Conference. (* if by
        coauthor)
      </>
    ),
    abstract: (
      <>
        How do organizations adapt internally when ethnic divisions intensify? We
        develop a model in which a bank jointly chooses the ethnicity of its branch
        manager and how much lending authority to delegate. Managers who share
        local borrowers&apos; ethnicity acquire better information about them but
        are also more prone to favor them at the bank&apos;s expense. Using a
        novel panel of 984 Ethiopian bank branches, we exploit the outbreak of
        civil war between our two survey waves and banks&apos; differential
        exposure to ethnic conflict through their branch networks as a source of
        plausibly exogenous variation in the salience of ethnic divisions. We
        find that banks more exposed to conflict rely more on managers who share
        the city&apos;s predominant ethnicity while simultaneously restricting
        their delegated lending authority. Consistent with increased favoritism,
        greater exposure to conflict is associated with lower interest rates and
        higher default rates among these managers relative to other managers.
        Our structural estimates suggest that, through the lending channel
        alone, conflict would induce banks to appoint fewer city-coethnic
        managers. Their increased share instead reflects a rise in their
        relative non-lending value. We corroborate our findings using variation
        in conflict exposure linked to the migration of Ethiopian Jews and
        explore the underlying mechanisms through a vignette experiment with
        LLM-generated synthetic CEOs.
      </>
    ),
    appendix: false,
  },
  {
    title:
      "Organisational Values, Decision Fatigue and Inclusion: Evidence from a Field Experiment",
    status: "Submitted",
    links: [
      {
        label: "Draft",
        href: "./files/Organisational_Values_Decision_Fatigue_and_Inclusion.pdf",
      },
      {
        label: "Appendix",
        href: "./files/Organisational_Values_Decision_Fatigue_and_Inclusion_Appendix.pdf",
      },
      { label: "CEPR DP", href: "https://cepr.org/publications/dp21457" },
      {
        label: "VoxDev",
        href: "https://voxdev.org/topic/institutions-political-economy/how-decision-fatigue-undermines-diversity-grant-making",
      },
    ],
    authors: (
      <>
        with Girum Abebe, {" "}
        <ExternalLink href="https://sianbrooke.com/">Siân Brooke</ExternalLink>,{" "}
        <ExternalLink href="https://cpd.org.au/people/tom-gole/">Tom Gole</ExternalLink> and{" "}
        <ExternalLink href="https://www.simonrquinn.com/">Simon Quinn</ExternalLink>
      </>
    ),
    presentations:
      "CSAE Research Workshop (2023), Food for Thought Seminar (Bocconi), CSAE Conference 2025, Milan Experimental Coffee, CEPR-EBRD 3rd Accelerating growth for women entrepreneurs joint research conference (EBRD). Upcoming: CEPR Paris Symposium.",
    abstract: (
      <>
        We conduct a field experiment within a business plan competition to
        examine how institutional features influence inclusive decision-making.
        In the control group, over the course of independent sequential
        assessments, evaluators become less likely to recommend female
        candidates. This pattern reduces the quality of their decisions, as
        measured by expert assessments and machine-learning methods. Informing
        judges of the organisation&apos;s commitment to equal opportunity entirely
        offsets this decline, whereas requiring judges to justify decisions to
        peers has a more muted effect. Our results show that decision fatigue can
        undermine both decision quality and inclusivity, but simple organisational
        messaging can resolve this.
      </>
    ),
  },
];

const jobMarketPaper = paperCatalog.find((paper) =>
  paper.title.startsWith("Banking under Conflict"),
);

const papers = paperCatalog.filter(
  (paper) => !paper.title.startsWith("Banking under Conflict"),
);

function ExternalLink({ href, children }: React.PropsWithChildren<{ href: string }>) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

function PaperEntry({
  paper,
  defaultOpen = false,
}: {
  paper: Paper;
  defaultOpen?: boolean;
}) {
  return (
    <article className="paper section">
      <div className="paper-title-row">
        <span className="paper-title">{paper.title}</span>
        {paper.status && <span className="status">{paper.status}</span>}
      </div>
      <p className="paper-links">
        {paper.links.map((link) => (
          <ExternalLink href={link.href} key={link.label}>
            [{link.label}]
          </ExternalLink>
        ))}
      </p>
      {paper.authors && <p className="authors">{paper.authors}</p>}
      <details className="paper-details" open={defaultOpen}>
        <summary>Abstract</summary>
        <div className="paper-body">
          <p className="presentations">
            <em>Presentations:</em> {paper.presentations}
          </p>
          <p className="abstract">
            <span>Abstract:</span> {paper.abstract}
          </p>
        </div>
      </details>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a
            className="bocconi-logo"
            href="https://www.unibocconi.it/"
            target="_blank"
            rel="noreferrer"
            aria-label="Bocconi University"
          >
            <img src="/bocconi.png" alt="Bocconi University" />
          </a>
          <nav aria-label="Main navigation">
            <a href="#job-market-paper">Job market paper</a>
            <a href="#working-papers">Working papers</a>
            <a href="#work-in-progress">Work in progress</a>
          </nav>
        </div>
      </header>

      <main id="top" className="home-main">
        <section className="intro section">
          <div className="intro-grid">
            <div className="portrait-wrap">
              <img
                src="./profile.jpg"
                alt="Portrait of Tom Schwantje"
                width={225}
                height={340}
              />
            </div>
            <div className="bio">
              <h1>Tom Schwantje</h1>
              <div className="bio-copy">
                <p>
                  I am a Postdoctoral Research Fellow at Bocconi University, where I
                  am affiliated with{" "}
                  <ExternalLink href="https://igier.unibocconi.eu">IGIER</ExternalLink>{" "}
                  and{" "}
                  <ExternalLink href="https://baffi.unibocconi.eu/research-units/finafrica">
                    FINAFRICA
                  </ExternalLink>
                  .
                </p>
                <p className="job-market-note">
                  I am on the 2026–27 academic job market.
                </p>
                <p>
                  I am an organisational economist studying how firms in low-income
                  countries, and banks in particular, make decisions. My research
                  examines whom firms give authority to, how much discretion they
                  delegate, and how rules and norms shape managerial decisions. I
                  study how these organisational choices shape access to credit and
                  employment.
                </p>
                <p>
                  Many of my projects develop new (Bayesian) tools to measure
                  management, such as the rules managers use to make decisions,
                  management practices in banks, and management styles among young
                  professionals.
                </p>
                <p>Always happy to talk about these topics, please reach out!</p>
              </div>
              <div className="contact">
                <p>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:tom.schwantje@unibocconi.it">
                    tom.schwantje@unibocconi.it
                  </a>
                </p>
                <p>
                  <ExternalLink href="./files/Tom_Schwantje_CV.pdf">
                    Curriculum Vitae
                  </ExternalLink>
                </p>
                <p>
                  <ExternalLink href="./files/Tom_Schwantje_Research_Statement.pdf">
                    Research Statement
                  </ExternalLink>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="job-market-paper" className="section section-heading">
          <h2>Job Market Paper</h2>
        </section>

        {jobMarketPaper && <PaperEntry paper={jobMarketPaper} defaultOpen />}

        <section id="working-papers" className="section section-heading">
          <h2>Working papers</h2>
        </section>

        {papers.map((paper) => (
          <PaperEntry paper={paper} key={paper.title} />
        ))}

        <section id="work-in-progress" className="section wip">
          <h2>Selected Work in Progress</h2>
          <div className="wip-list">
            <div className="wip-item">
              <h3>Management and Technology Adoption in Banking</h3>
              <p>
                with <ExternalLink href="https://finance.unibocconi.eu/faculty/nicola-limodio">Nicola Limodio</ExternalLink>
              </p>
            </div>
            <div className="wip-item">
              <h3>
                Heterogeneity in Management Practices: A Bayesian Approach to
                Identifying Complementarities
              </h3>
            </div>
            <div className="wip-item">
              <h3>Wholesale Funding and Lending to Female African Entrepreneurs</h3>
              <p>
                with <ExternalLink href="https://thorstenbeck.com">Thorsten Beck</ExternalLink>{" "}
                (in collaboration with Innovations for Poverty Action)
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
