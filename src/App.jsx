import { useState, useEffect } from "react";

const STORAGE_KEY = "java_checklist_v1";

const STATUS = {
  UNKNOWN: "unknown",
  KNOWN: "known",
  UPDATE: "update",
  LEARN: "learn",
};

const STATUS_META = {
  [STATUS.UNKNOWN]:  { label: "Not Set",   emoji: "○", bg: "#F3F4F6", text: "#9CA3AF", border: "#E5E7EB" },
  [STATUS.KNOWN]:    { label: "✓ Known",   emoji: "✓", bg: "#ECFDF5", text: "#059669", border: "#6EE7B7" },
  [STATUS.UPDATE]:   { label: "↑ Update",  emoji: "↑", bg: "#FFF7ED", text: "#D97706", border: "#FCD34D" },
  [STATUS.LEARN]:    { label: "★ To Learn",emoji: "★", bg: "#EFF6FF", text: "#2563EB", border: "#93C5FD" },
};

const SECTIONS = [
  {
    id: "java-modern",
    title: "Modern Java (17 / 21)",
    icon: "☕",
    color: "#7C3AED",
    items: [
      { id: "j1",  text: "Java 8 Streams & Lambdas",           default: STATUS.KNOWN },
      { id: "j2",  text: "Java 8 Optional, Method References",  default: STATUS.KNOWN },
      { id: "j3",  text: "Java 11 — String methods, HttpClient",default: STATUS.UPDATE },
      { id: "j4",  text: "Java 17 — Records",                   default: STATUS.LEARN },
      { id: "j5",  text: "Java 17 — Sealed Classes",            default: STATUS.LEARN },
      { id: "j6",  text: "Java 17 — Pattern Matching instanceof",default: STATUS.LEARN },
      { id: "j7",  text: "Java 17 — Switch Expressions",        default: STATUS.LEARN },
      { id: "j8",  text: "Java 17 — Text Blocks",               default: STATUS.LEARN },
      { id: "j9",  text: "Java 21 — Virtual Threads (Loom)",    default: STATUS.LEARN },
      { id: "j10", text: "Java 21 — Structured Concurrency",    default: STATUS.LEARN },
      { id: "j11", text: "Java 21 — SequencedCollection",       default: STATUS.LEARN },
      { id: "j12", text: "G1GC / ZGC / Garbage Collectors",     default: STATUS.UPDATE },
      { id: "j13", text: "JVM memory model (Heap, Metaspace)",  default: STATUS.UPDATE },
      { id: "j14", text: "Multithreading & Concurrency basics", default: STATUS.KNOWN },
      { id: "j15", text: "CompletableFuture",                   default: STATUS.UPDATE },
    ],
  },
  {
    id: "spring",
    title: "Spring Boot 3.x",
    icon: "🌱",
    color: "#059669",
    items: [
      { id: "s1",  text: "Spring Core — IoC, DI, Beans",                default: STATUS.KNOWN },
      { id: "s2",  text: "Spring MVC — REST APIs",                        default: STATUS.KNOWN },
      { id: "s3",  text: "Spring Boot auto-configuration internals",       default: STATUS.UPDATE },
      { id: "s4",  text: "Spring Boot 3.x — Jakarta EE namespace (javax→jakarta)", default: STATUS.LEARN },
      { id: "s5",  text: "Spring Boot 3.x — AOT + GraalVM Native",        default: STATUS.LEARN },
      { id: "s6",  text: "Spring Boot Actuator — health, metrics, custom endpoints", default: STATUS.UPDATE },
      { id: "s7",  text: "Spring Data JPA — advanced (Specifications, Projections)", default: STATUS.UPDATE },
      { id: "s8",  text: "Spring Data JPA — Auditing, @EntityListeners",  default: STATUS.UPDATE },
      { id: "s9",  text: "Spring Security 6 — SecurityFilterChain",       default: STATUS.LEARN },
      { id: "s10", text: "JWT Authentication with Spring Security",        default: STATUS.LEARN },
      { id: "s11", text: "OAuth2 / Keycloak Integration",                  default: STATUS.LEARN },
      { id: "s12", text: "Global Exception Handling — @ControllerAdvice",  default: STATUS.KNOWN },
      { id: "s13", text: "Validation — @Valid, custom validators",         default: STATUS.KNOWN },
      { id: "s14", text: "Spring Boot Caching — @Cacheable, Redis",       default: STATUS.UPDATE },
      { id: "s15", text: "Spring Scheduling — @Scheduled",                default: STATUS.KNOWN },
      { id: "s16", text: "Custom Spring Boot Starter creation",            default: STATUS.LEARN },
    ],
  },
  {
    id: "microservices",
    title: "Microservices & Distributed Systems",
    icon: "🔗",
    color: "#DC2626",
    items: [
      { id: "m1",  text: "Microservices vs Monolith — trade-offs",    default: STATUS.UPDATE },
      { id: "m2",  text: "Domain-Driven Design — bounded contexts",   default: STATUS.LEARN },
      { id: "m3",  text: "Spring Cloud — Eureka (Service Discovery)", default: STATUS.LEARN },
      { id: "m4",  text: "Spring Cloud Gateway — API Gateway",        default: STATUS.LEARN },
      { id: "m5",  text: "Spring Cloud Config Server",                default: STATUS.LEARN },
      { id: "m6",  text: "OpenFeign — declarative REST client",       default: STATUS.LEARN },
      { id: "m7",  text: "Resilience4j — Circuit Breaker, Retry",     default: STATUS.LEARN },
      { id: "m8",  text: "SAGA Pattern (orchestration vs choreography)", default: STATUS.LEARN },
      { id: "m9",  text: "CQRS Pattern",                              default: STATUS.LEARN },
      { id: "m10", text: "Event Sourcing",                            default: STATUS.LEARN },
      { id: "m11", text: "Outbox Pattern",                            default: STATUS.LEARN },
      { id: "m12", text: "API Versioning strategies",                 default: STATUS.UPDATE },
      { id: "m13", text: "Service Mesh basics (Istio / Linkerd)",     default: STATUS.LEARN },
      { id: "m14", text: "gRPC basics",                               default: STATUS.LEARN },
    ],
  },
  {
    id: "kafka",
    title: "Apache Kafka & Messaging",
    icon: "⚡",
    color: "#D97706",
    items: [
      { id: "k1", text: "Kafka architecture — Brokers, Topics, Partitions", default: STATUS.LEARN },
      { id: "k2", text: "Producers & Consumers (Spring Kafka)",              default: STATUS.LEARN },
      { id: "k3", text: "Consumer Groups & Rebalancing",                     default: STATUS.LEARN },
      { id: "k4", text: "At-least-once vs Exactly-once delivery",            default: STATUS.LEARN },
      { id: "k5", text: "Kafka Streams — stream processing",                 default: STATUS.LEARN },
      { id: "k6", text: "Schema Registry (Avro / Protobuf)",                 default: STATUS.LEARN },
      { id: "k7", text: "Debezium — Change Data Capture (CDC)",              default: STATUS.LEARN },
      { id: "k8", text: "Kafka Connect basics",                              default: STATUS.LEARN },
      { id: "k9", text: "RabbitMQ basics (awareness)",                       default: STATUS.LEARN },
    ],
  },
  {
    id: "docker-k8s",
    title: "Docker & Kubernetes",
    icon: "🐳",
    color: "#0284C7",
    items: [
      { id: "d1",  text: "Docker — Dockerfile basics",                         default: STATUS.LEARN },
      { id: "d2",  text: "Docker — Multi-stage builds",                        default: STATUS.LEARN },
      { id: "d3",  text: "Docker Compose — multi-container apps",              default: STATUS.LEARN },
      { id: "d4",  text: "Docker image optimisation & best practices",         default: STATUS.LEARN },
      { id: "d5",  text: "Kubernetes — Pods, Deployments, ReplicaSets",       default: STATUS.LEARN },
      { id: "d6",  text: "Kubernetes — Services (ClusterIP, NodePort, LB)",   default: STATUS.LEARN },
      { id: "d7",  text: "Kubernetes — Ingress, ConfigMap, Secrets",          default: STATUS.LEARN },
      { id: "d8",  text: "Kubernetes — Liveness & Readiness Probes",          default: STATUS.LEARN },
      { id: "d9",  text: "Kubernetes — HPA (Horizontal Pod Autoscaler)",      default: STATUS.LEARN },
      { id: "d10", text: "Helm Charts — deploy Spring Boot on K8s",           default: STATUS.LEARN },
      { id: "d11", text: "kubectl — essential debug commands",                default: STATUS.LEARN },
      { id: "d12", text: "Zero-downtime deployment (blue-green, rolling)",    default: STATUS.LEARN },
      { id: "d13", text: "Minikube / Kind — local K8s cluster",              default: STATUS.LEARN },
    ],
  },
  {
    id: "cloud",
    title: "AWS Cloud",
    icon: "☁️",
    color: "#EA580C",
    items: [
      { id: "a1",  text: "AWS fundamentals — EC2, S3, RDS, VPC, IAM",  default: STATUS.LEARN },
      { id: "a2",  text: "AWS IAM — Roles, Policies, Least Privilege",  default: STATUS.LEARN },
      { id: "a3",  text: "AWS ECR — Container registry",                default: STATUS.LEARN },
      { id: "a4",  text: "AWS ECS vs EKS — when to use which",         default: STATUS.LEARN },
      { id: "a5",  text: "AWS Lambda — serverless basics",              default: STATUS.LEARN },
      { id: "a6",  text: "AWS ALB vs NLB — load balancer types",       default: STATUS.LEARN },
      { id: "a7",  text: "AWS RDS — managed databases, read replicas",  default: STATUS.LEARN },
      { id: "a8",  text: "AWS CloudWatch — logs and metrics",           default: STATUS.LEARN },
      { id: "a9",  text: "AWS Well-Architected Framework (5 pillars)",  default: STATUS.LEARN },
      { id: "a10", text: "Terraform basics — IaC for AWS",             default: STATUS.LEARN },
    ],
  },
  {
    id: "testing",
    title: "Testing",
    icon: "🧪",
    color: "#7C3AED",
    items: [
      { id: "t1", text: "JUnit 4 basics",                                       default: STATUS.KNOWN },
      { id: "t2", text: "JUnit 5 — @Nested, @ParameterizedTest, @ExtendWith",  default: STATUS.UPDATE },
      { id: "t3", text: "Mockito — @Mock, @InjectMocks, verify(), ArgumentCaptor", default: STATUS.UPDATE },
      { id: "t4", text: "Spring Boot Test — @SpringBootTest, @WebMvcTest",      default: STATUS.UPDATE },
      { id: "t5", text: "Spring Boot Test — @DataJpaTest",                     default: STATUS.UPDATE },
      { id: "t6", text: "Testcontainers — DB & Kafka in integration tests",    default: STATUS.LEARN },
      { id: "t7", text: "Test pyramid — unit / integration / e2e",             default: STATUS.UPDATE },
      { id: "t8", text: "Contract testing — Spring Cloud Contract",            default: STATUS.LEARN },
      { id: "t9", text: "Code coverage — JaCoCo",                             default: STATUS.UPDATE },
    ],
  },
  {
    id: "observability",
    title: "Observability & DevOps",
    icon: "📡",
    color: "#0F766E",
    items: [
      { id: "o1",  text: "Structured Logging — SLF4J, Logback, MDC",         default: STATUS.UPDATE },
      { id: "o2",  text: "Micrometer — custom metrics in Spring Boot",        default: STATUS.LEARN },
      { id: "o3",  text: "Prometheus + Grafana setup",                        default: STATUS.LEARN },
      { id: "o4",  text: "Distributed Tracing — OpenTelemetry",              default: STATUS.LEARN },
      { id: "o5",  text: "Zipkin / Jaeger — trace visualisation",            default: STATUS.LEARN },
      { id: "o6",  text: "ELK Stack awareness (Elastic, Logstash, Kibana)",  default: STATUS.LEARN },
      { id: "o7",  text: "GitHub Actions — CI/CD pipeline basics",           default: STATUS.LEARN },
      { id: "o8",  text: "Build: test → Docker build → push ECR → deploy",  default: STATUS.LEARN },
      { id: "o9",  text: "GitOps concepts (ArgoCD / Flux awareness)",        default: STATUS.LEARN },
    ],
  },
  {
    id: "databases",
    title: "Databases & Caching",
    icon: "🗄️",
    color: "#6D28D9",
    items: [
      { id: "db1", text: "SQL — complex queries, joins, indexes",             default: STATUS.KNOWN },
      { id: "db2", text: "PostgreSQL — features over MySQL",                  default: STATUS.UPDATE },
      { id: "db3", text: "JPA/Hibernate — lazy loading, N+1 problem",        default: STATUS.UPDATE },
      { id: "db4", text: "Database migrations — Flyway / Liquibase",         default: STATUS.UPDATE },
      { id: "db5", text: "Redis — caching, pub/sub, data structures",        default: STATUS.LEARN },
      { id: "db6", text: "MongoDB basics — document model",                  default: STATUS.LEARN },
      { id: "db7", text: "Database sharding & replication concepts",         default: STATUS.LEARN },
      { id: "db8", text: "Connection pooling — HikariCP",                   default: STATUS.UPDATE },
    ],
  },
  {
    id: "system-design",
    title: "System Design & Architecture",
    icon: "🏗️",
    color: "#BE185D",
    items: [
      { id: "sd1", text: "CAP theorem",                                           default: STATUS.LEARN },
      { id: "sd2", text: "Horizontal vs vertical scaling",                        default: STATUS.UPDATE },
      { id: "sd3", text: "Load balancing strategies",                             default: STATUS.UPDATE },
      { id: "sd4", text: "Caching strategies — write-through, write-behind",     default: STATUS.LEARN },
      { id: "sd5", text: "Design: URL shortener",                                 default: STATUS.LEARN },
      { id: "sd6", text: "Design: notification service (1M msgs/day)",           default: STATUS.LEARN },
      { id: "sd7", text: "Design: payment processing with SAGA",                  default: STATUS.LEARN },
      { id: "sd8", text: "Rate limiting — Token Bucket, Sliding Window",         default: STATUS.LEARN },
      { id: "sd9", text: "API design — pagination, versioning, idempotency",     default: STATUS.UPDATE },
      { id: "sd10",text: "12-Factor App principles",                             default: STATUS.LEARN },
    ],
  },
  {
    id: "agile-tools",
    title: "Agile & Tools",
    icon: "⚙️",
    color: "#374151",
    items: [
      { id: "ag1", text: "Agile / Scrum — ceremonies, roles",       default: STATUS.KNOWN },
      { id: "ag2", text: "Jira — ticket management",                default: STATUS.KNOWN },
      { id: "ag3", text: "Git — branching strategies (GitFlow, trunk-based)", default: STATUS.UPDATE },
      { id: "ag4", text: "Git — advanced (rebase, cherry-pick, stash)",       default: STATUS.UPDATE },
      { id: "ag5", text: "Maven / Gradle build tools",              default: STATUS.KNOWN },
      { id: "ag6", text: "IntelliJ IDEA — productivity tips",       default: STATUS.UPDATE },
      { id: "ag7", text: "Postman / REST client testing",           default: STATUS.KNOWN },
      { id: "ag8", text: "SonarQube — code quality gates",         default: STATUS.LEARN },
    ],
  },
  {
    id: "frontend",
    title: "Frontend (Angular / React basics)",
    icon: "🖥️",
    color: "#B91C1C",
    items: [
      { id: "f1", text: "Angular — components, services, routing",        default: STATUS.UPDATE },
      { id: "f2", text: "Angular — RxJS / Observables",                  default: STATUS.UPDATE },
      { id: "f3", text: "Angular — HTTP Client, interceptors",            default: STATUS.UPDATE },
      { id: "f4", text: "TypeScript fundamentals",                        default: STATUS.UPDATE },
      { id: "f5", text: "React basics — components, hooks (optional)",   default: STATUS.LEARN },
      { id: "f6", text: "REST API consumption from Angular/React",        default: STATUS.KNOWN },
    ],
  },
  {
    id: "ai-integration",
    title: "AI Integration (Emerging / Bonus)",
    icon: "🤖",
    color: "#0E7490",
    items: [
      { id: "ai1", text: "Spring AI — OpenAI / Anthropic API integration", default: STATUS.LEARN },
      { id: "ai2", text: "RAG (Retrieval-Augmented Generation) pattern",   default: STATUS.LEARN },
      { id: "ai3", text: "LangChain4j basics",                             default: STATUS.LEARN },
      { id: "ai4", text: "Vector databases — pgvector, Weaviate basics",   default: STATUS.LEARN },
      { id: "ai5", text: "Calling LLM APIs from Spring Boot (REST)",       default: STATUS.LEARN },
    ],
  },
];

const CYCLE = [STATUS.UNKNOWN, STATUS.KNOWN, STATUS.UPDATE, STATUS.LEARN];

function getInitialState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  const state = {};
  SECTIONS.forEach(sec => sec.items.forEach(item => { state[item.id] = item.default; }));
  return state;
}

export default function App() {
  const [statuses, setStatuses] = useState(getInitialState);
  const [filter, setFilter] = useState("all");
  const [collapsed, setCollapsed] = useState({});
  const [search, setSearch] = useState("");

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(statuses)); } catch {}
  }, [statuses]);

  const cycle = (id) => {
    setStatuses(prev => {
      const cur = prev[id] || STATUS.UNKNOWN;
      const next = CYCLE[(CYCLE.indexOf(cur) + 1) % CYCLE.length];
      return { ...prev, [id]: next };
    });
  };

  const setAll = (sectionId, status) => {
    const sec = SECTIONS.find(s => s.id === sectionId);
    if (!sec) return;
    setStatuses(prev => {
      const next = { ...prev };
      sec.items.forEach(item => { next[item.id] = status; });
      return next;
    });
  };

  const reset = () => {
    const state = {};
    SECTIONS.forEach(sec => sec.items.forEach(item => { state[item.id] = item.default; }));
    setStatuses(state);
  };

  const toggleCollapse = (id) => setCollapsed(p => ({ ...p, [id]: !p[id] }));

  const allItems = SECTIONS.flatMap(s => s.items);
  const counts = {
    total: allItems.length,
    known: allItems.filter(i => statuses[i.id] === STATUS.KNOWN).length,
    update: allItems.filter(i => statuses[i.id] === STATUS.UPDATE).length,
    learn: allItems.filter(i => statuses[i.id] === STATUS.LEARN).length,
    unknown: allItems.filter(i => statuses[i.id] === STATUS.UNKNOWN).length,
  };
  const pct = Math.round(((counts.known) / counts.total) * 100);

  const filteredSections = SECTIONS.map(sec => ({
    ...sec,
    items: sec.items.filter(item => {
      const matchFilter = filter === "all" || statuses[item.id] === filter;
      const matchSearch = search === "" || item.text.toLowerCase().includes(search.toLowerCase());
      return matchFilter && matchSearch;
    })
  })).filter(sec => sec.items.length > 0);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0F0C29 0%, #1a1040 40%, #0a1628 100%)",
      fontFamily: "'Georgia', serif",
      padding: "24px 16px",
      color: "#F8FAFC",
    }}>

      {/* Header */}
      <div style={{ maxWidth: 900, margin: "0 auto 28px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: "0.2em", color: "#94A3B8", textTransform: "uppercase", marginBottom: 4 }}>Java Career Upgrade</div>
            <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700, background: "linear-gradient(90deg, #A78BFA, #60A5FA)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Learning Checklist
            </h1>
            <p style={{ margin: "6px 0 0", fontSize: 13, color: "#94A3B8" }}>
              Click any item to cycle: <span style={{ color: "#9CA3AF" }}>Not Set</span> → <span style={{ color: "#10B981" }}>Known</span> → <span style={{ color: "#F59E0B" }}>Update</span> → <span style={{ color: "#3B82F6" }}>To Learn</span>
            </p>
          </div>
          <button onClick={reset} style={{
            background: "transparent", border: "1px solid #374151", color: "#9CA3AF",
            borderRadius: 8, padding: "6px 14px", fontSize: 12, cursor: "pointer"
          }}>↺ Reset Defaults</button>
        </div>

        {/* Stats Bar */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginTop: 20 }}>
          {[
            { label: "Known", count: counts.known,   color: "#10B981", bg: "rgba(16,185,129,0.1)", emoji: "✓" },
            { label: "To Update", count: counts.update, color: "#F59E0B", bg: "rgba(245,158,11,0.1)", emoji: "↑" },
            { label: "To Learn", count: counts.learn,  color: "#3B82F6", bg: "rgba(59,130,246,0.1)", emoji: "★" },
            { label: "Not Set",  count: counts.unknown, color: "#6B7280", bg: "rgba(107,114,128,0.1)", emoji: "○" },
          ].map(s => (
            <div key={s.label} onClick={() => setFilter(filter === (s.label === "Known" ? STATUS.KNOWN : s.label === "To Update" ? STATUS.UPDATE : s.label === "To Learn" ? STATUS.LEARN : STATUS.UNKNOWN) ? "all" : (s.label === "Known" ? STATUS.KNOWN : s.label === "To Update" ? STATUS.UPDATE : s.label === "To Learn" ? STATUS.LEARN : STATUS.UNKNOWN))}
              style={{
                background: s.bg, border: `1px solid ${s.color}33`, borderRadius: 10,
                padding: "10px 14px", cursor: "pointer", transition: "all 0.2s",
                outline: filter === (s.label === "Known" ? STATUS.KNOWN : s.label === "To Update" ? STATUS.UPDATE : s.label === "To Learn" ? STATUS.LEARN : STATUS.UNKNOWN) ? `2px solid ${s.color}` : "none"
              }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.emoji} {s.count}</div>
              <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Progress */}
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 12, color: "#94A3B8" }}>
            <span>Mastery Progress ({counts.known} / {counts.total} topics known)</span>
            <span style={{ color: "#A78BFA", fontWeight: 600 }}>{pct}%</span>
          </div>
          <div style={{ height: 8, background: "#1E293B", borderRadius: 99, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(90deg, #7C3AED, #2563EB)", borderRadius: 99, transition: "width 0.4s ease" }} />
          </div>
          <div style={{ display: "flex", gap: 0, marginTop: 4, height: 4, borderRadius: 99, overflow: "hidden" }}>
            <div style={{ width: `${(counts.known/counts.total)*100}%`, background: "#10B981" }} />
            <div style={{ width: `${(counts.update/counts.total)*100}%`, background: "#F59E0B" }} />
            <div style={{ width: `${(counts.learn/counts.total)*100}%`, background: "#3B82F6" }} />
            <div style={{ flex: 1, background: "#1E293B" }} />
          </div>
        </div>

        {/* Search & Filter */}
        <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
          <input
            placeholder="🔍  Search topics..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              flex: 1, minWidth: 180, background: "#1E293B", border: "1px solid #334155",
              borderRadius: 8, padding: "8px 14px", color: "#F1F5F9", fontSize: 13, outline: "none"
            }}
          />
          <button onClick={() => setFilter("all")} style={{
            background: filter === "all" ? "#7C3AED" : "#1E293B",
            border: "1px solid #334155", color: "#F1F5F9", borderRadius: 8,
            padding: "8px 14px", fontSize: 12, cursor: "pointer"
          }}>All</button>
        </div>
      </div>

      {/* Sections */}
      <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", flexDirection: "column", gap: 16 }}>
        {filteredSections.map(sec => {
          const sItems = sec.items;
          const sKnown = sItems.filter(i => statuses[i.id] === STATUS.KNOWN).length;
          const isCollapsed = collapsed[sec.id];
          return (
            <div key={sec.id} style={{
              background: "rgba(255,255,255,0.03)", backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14,
              overflow: "hidden", transition: "all 0.2s"
            }}>
              {/* Section Header */}
              <div onClick={() => toggleCollapse(sec.id)} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "14px 18px", cursor: "pointer",
                borderBottom: isCollapsed ? "none" : "1px solid rgba(255,255,255,0.06)",
                background: `linear-gradient(90deg, ${sec.color}22, transparent)`
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 20 }}>{sec.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: "#F1F5F9" }}>{sec.title}</div>
                    <div style={{ fontSize: 11, color: "#64748B", marginTop: 1 }}>
                      {sKnown}/{sItems.length} known
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {/* Mini progress */}
                  <div style={{ display: "flex", gap: 3 }}>
                    {[STATUS.KNOWN, STATUS.UPDATE, STATUS.LEARN].map(st => {
                      const n = sItems.filter(i => statuses[i.id] === st).length;
                      if (n === 0) return null;
                      return (
                        <span key={st} style={{
                          fontSize: 10, padding: "2px 6px", borderRadius: 20,
                          background: STATUS_META[st].bg, color: STATUS_META[st].text,
                          border: `1px solid ${STATUS_META[st].border}`
                        }}>{n}</span>
                      );
                    })}
                  </div>
                  <span style={{ color: "#64748B", fontSize: 14 }}>{isCollapsed ? "▸" : "▾"}</span>
                </div>
              </div>

              {!isCollapsed && (
                <>
                  {/* Section quick actions */}
                  <div style={{ display: "flex", gap: 6, padding: "8px 18px", background: "rgba(0,0,0,0.2)" }}>
                    <span style={{ fontSize: 11, color: "#64748B", marginRight: 4, lineHeight: "24px" }}>Mark all as:</span>
                    {[STATUS.KNOWN, STATUS.UPDATE, STATUS.LEARN, STATUS.UNKNOWN].map(st => (
                      <button key={st} onClick={() => setAll(sec.id, st)} style={{
                        background: STATUS_META[st].bg, border: `1px solid ${STATUS_META[st].border}`,
                        color: STATUS_META[st].text, borderRadius: 6, padding: "2px 8px",
                        fontSize: 11, cursor: "pointer"
                      }}>{STATUS_META[st].label}</button>
                    ))}
                  </div>

                  {/* Items */}
                  <div style={{ padding: "8px 12px 12px" }}>
                    {sItems.map((item, idx) => {
                      const st = statuses[item.id] || STATUS.UNKNOWN;
                      const meta = STATUS_META[st];
                      return (
                        <div key={item.id} onClick={() => cycle(item.id)} style={{
                          display: "flex", alignItems: "center", gap: 12,
                          padding: "9px 10px", borderRadius: 8, cursor: "pointer",
                          background: idx % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
                          transition: "background 0.15s",
                          userSelect: "none",
                        }}
                          onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.06)"}
                          onMouseLeave={e => e.currentTarget.style.background = idx % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent"}
                        >
                          {/* Status badge */}
                          <div style={{
                            minWidth: 88, height: 24, borderRadius: 6, display: "flex",
                            alignItems: "center", justifyContent: "center",
                            background: meta.bg, border: `1px solid ${meta.border}`,
                            fontSize: 11, fontWeight: 600, color: meta.text,
                            fontFamily: "monospace", letterSpacing: "0.02em"
                          }}>
                            {meta.emoji} {meta.label.replace("✓ ", "").replace("↑ ", "").replace("★ ", "")}
                          </div>

                          {/* Text */}
                          <span style={{
                            fontSize: 13.5, color: st === STATUS.KNOWN ? "#94A3B8" : "#E2E8F0",
                            textDecoration: st === STATUS.KNOWN ? "line-through" : "none",
                            flex: 1,
                            opacity: st === STATUS.UNKNOWN ? 0.6 : 1
                          }}>{item.text}</span>

                          {/* Left color indicator */}
                          <div style={{ width: 4, height: 4, borderRadius: "50%", background: meta.text, opacity: st === STATUS.UNKNOWN ? 0.2 : 0.8 }} />
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          );
        })}

        {filteredSections.length === 0 && (
          <div style={{ textAlign: "center", padding: 60, color: "#64748B" }}>
            No topics match your current filter / search.
          </div>
        )}

        {/* Legend */}
        <div style={{
          background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 12, padding: "14px 20px", marginTop: 8
        }}>
          <div style={{ fontSize: 11, color: "#64748B", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em" }}>How to use</div>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            {[
              { emoji: "✓", label: "Known", desc: "Confident — no action needed", color: "#10B981" },
              { emoji: "↑", label: "Update", desc: "Know the basics, need to deepen", color: "#F59E0B" },
              { emoji: "★", label: "To Learn", desc: "New topic — schedule study time", color: "#3B82F6" },
              { emoji: "○", label: "Not Set", desc: "Click any item to start cycling", color: "#6B7280" },
            ].map(l => (
              <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 14, color: l.color }}>{l.emoji}</span>
                <div>
                  <span style={{ fontSize: 12, color: l.color, fontWeight: 600 }}>{l.label}</span>
                  <span style={{ fontSize: 11, color: "#64748B" }}> — {l.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}