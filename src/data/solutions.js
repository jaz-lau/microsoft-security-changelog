export const RAW_SOLUTIONS = [
  {
    name: "1Password",
    entries: [
      { version: "3.0.6", date: "29-09-2026", text: "Fixed CCP Data Connector deployment failure (\"Custom input stream must be defined in streamDeclarations\") by adding streamDeclarations to the DCR, and mapped API fields uuid and type to the uuid_s and action_type columns.", contentTypes: ["Data Connector"] },
      { version: "3.0.5", date: "06-08-2026", text: "Reverted CCP Data Connector polling to time-window based (NextPageToken) requests to stop the duplicate ingestion introduced in 3.0.3, where each event was re-ingested on every poll for approximately one hour.", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "23-07-2026", text: "Updated CCP Data Connector to use 1Password Events API v2 endpoints (signinattempts, auditevents, itemusages) and added v2 fields (account_uuid, actor_type, actor_account_uuid, user_type, user_account_uuid) to the OnePasswordEventLogs_CL table.", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "06-07-2026", text: "Fixed CCP Data Connector to use cursor-based (PersistentToken) polling so late-synced item usage events (e.g. reveal, secure-copy) are no longer dropped.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "21-10-2024", text: "Added new CCP Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "27-06-2024", text: "Fixed typo error in Analytic Rule 1Password - Changes to SSO configuration.yaml. Fixed Logo link and typo in CreateUI.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "12-06-2024", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "42Crunch API Protection",
    entries: [
      { version: "3.0.3", date: "27-07-2026", text: "Promoted the connector to GA Renamed CCF Push Data Connector files (ConnectorDefinition, DCR, PollerConfig) in the 42Crunch_CCF folder to follow the standard CCF naming convention. Added Parser alias function (FortyTwoCrunchAPIProtectionV2) for the V2 table.", contentTypes: ["Data Connector","Parser"] },
      { version: "3.0.2", date: "15-07-2026", text: "Update publisher and support information in SolutionMetadata.json", contentTypes: [] },
      { version: "3.0.1", date: "25-05-2026", text: "Added CCF Push Data Connector (OAuth2/Entra ID via DCE/DCR) alongside legacy connector; added backward-compatible Parser (FortyTwoCrunchAPIProtection) supporting both apifirewall_log_1_CL and FortyTwoCrunchAPIProtectionV2_CL schemas. Updated all 11 Analytic Rules to use the parser alias and PascalCase column names, added Migration Guide with end-to-end validated ccf-forwarder sample deployment, and refreshed Workbook metadata.", contentTypes: ["Analytic Rule","Data Connector","Workbook","Parser"] },
      { version: "3.0.0", date: "15-07-2024", text: "Missing Tactics and Techniques added", contentTypes: [] },
    ],
  },
  {
    name: "Abnormal Security",
    alias: "AbnormalSecurity",
    entries: [
      { version: "3.1.1", date: "02-12-2026", text: "Show the Region picker during solution installation and list only Log Analytics workspaces in the selected region.", contentTypes: [] },
      { version: "3.1.0", date: "05-06-2026", text: "Added Microsoft Sentinel content for the CCF Push connector to meet MISA integration criteria: four scheduled Analytic Rules (high-risk email attack, account takeover, user-reported malicious email, vendor compromise) with entity mappings and MITRE ATT&CK techniques; four Hunting Queries; four Parsers normalizing the per-event-type tables to friendly column names; an Abnormal Security Overview Workbook; and an incident-comment Playbook.", contentTypes: ["Analytic Rule","Hunting Query","Playbook","Workbook","Parser"] },
      { version: "3.0.0", date: "08-05-2026", text: "Added CCF Push connector with multi-table routing (9 tables), DeployPushConnectorButton, and OAuth 2.0 authentication. Legacy Azure Functions connector retained for backward compatibility.", contentTypes: [] },
      { version: "3.0.0", date: "08-05-2026", text: "Full MLA column parity: renamed abx_body_* columns to abx_body_abx_body_*, added abx_body_abx_metadata_* columns across all 9 streams. Fixed DCR transforms with explicit tostring(abx_body) and tostring(abx_metadata) conversions. Fixed fallback stream to Custom-ABNORMAL_SECURITY_LOGS_CL. Added top-level workspace/tables resources in mainTemplate for direct ARM deployment.", contentTypes: [] },
      { version: "2.0.1", date: "29-06-2023", text: "Renaming Azure Function to Azure Functions in Data Connector Description and Updated the python runtime version to 3.11", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "AbuseIPDB",
    entries: [
      { version: "3.0.2", date: "09-12-2025", text: "Fix typos and update img Source in AbuseIPDB Playbook Solutions", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "29-03-2024", text: "Updated playbook description and corrected sentense formatting", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "31-07-2023", text: "Updated prerequisites for AbuseIPDB-BlacklistIpToThreatIntelligence playbook", contentTypes: ["Playbook"] },
    ],
  },
  {
    name: "Acronis Cyber Protect Cloud",
    entries: [
      { version: "3.0.0", date: "11-11-2025", text: "Initial Solution Release.", contentTypes: [] },
      { version: "3.0.0", date: "11-11-2025", text: "The publisherId has been Updated.", contentTypes: [] },
    ],
  },
  {
    name: "Agari",
    entries: [
      { version: "3.0.1", date: "20-08-2026", text: "Promoted CCF Data Connector to GA. Changed DCR Name. Removed unused endpoint.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "14-05-2026", text: "Created a Data Connector for Agari CCF Container.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Agent 365",
    entries: [
      { version: "3.1.3", date: "06-07-2026", text: "Fixed the Microsoft Agent Identities data connector query parsing issue.", contentTypes: ["Data Connector"] },
      { version: "3.1.2", date: "29-06-2026", text: "Bumped the Microsoft Agent Identities data connector version so Content Hub applies the latest connector content on solution update.", contentTypes: ["Data Connector"] },
      { version: "3.1.1", date: "08-06-2026", text: "Restored the stable Agent 365 solution content ID to align installed packages with the Content Hub catalog.", contentTypes: [] },
      { version: "3.1.0", date: "21-05-2026", text: "Added the Microsoft Agent Identities Data Connector in Public Preview. This version is not recommended due to an incorrect solution ID that prevents update detection in Content Hub; use version 3.1.1 or later.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "13-05-2026", text: "Renamed solution and connector from A365 Observability to Agent 365.", contentTypes: [] },
      { version: "3.0.0", date: "01-04-2026", text: "Releasing a new A365 Observability connector solution.", contentTypes: [] },
      { version: "3.0.0", date: "01-04-2026", text: "Remove security admin from A365 solution.", contentTypes: [] },
    ],
  },
  {
    name: "AI Analyst Darktrace",
    entries: [
      { version: "3.0.2", date: "08-06-2026", text: "Fixed contact link and added contact email", contentTypes: [] },
      { version: "3.0.1", date: "11-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "18-09-2023", text: "Addition of new AI Analyst Darktrace AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Airlock Digital",
    alias: "AirlockDigital",
    entries: [
      { version: "3.2.0", date: "05-08-2026", text: "Solution now published by Airlock Digital.", contentTypes: [] },
      { version: "3.2.0", date: "05-08-2026", text: "Updated Data Connector *Airlock Digital (Poll)*.", contentTypes: ["Data Connector"] },
      { version: "3.2.0", date: "05-08-2026", text: "Added new Data Connectors *Airlock Digital (Push)* and *Airlock Digital (Poll - SaaS)*.", contentTypes: ["Data Connector"] },
      { version: "3.2.0", date: "05-08-2026", text: "Added new Parsers and Workbook.", contentTypes: ["Workbook","Parser"] },
      { version: "3.1.1", date: "28-07-2026", text: "Promoted the Airlock Digital data connector from public preview to general availability (GA).", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "23-07-2026", text: "Added multi-instance support: multiple simultaneous Airlock Digital server connections via a grid and context-pane UX with a multi-select data type dropdown and per-connection friendly name. Added a ConnectorName column to all data tables to identify the originating connection. Fixed log ingestion: increased data connector poller timeout to 120s and corrected the pagination token path to slice notation for Server Activities and Execution Histories to resolve fetch timeouts and out-of-range paging errors. Removed deprecated graphQueriesTableName property (hardcoded table names in queries).", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "02-06-2026", text: "Fixed: Removed empty ApiKeyIdentifier field for Partner Center certification compliance. Fixed UX description typo.", contentTypes: [] },
      { version: "3.0.0", date: "20-05-2026", text: "Created a Data Connector for Airlock Digital CCF Container with Server Activities, Execution Histories, and File Activity Summary data streams.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "AIShield AI Security Monitoring",
    entries: [
      { version: "3.0.1", date: "06-03-2025", text: "Added new Analytic Rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "06-03-2025", text: "Added new Workbook GuardianDashboard.json.", contentTypes: ["Workbook"] },
      { version: "3.0.1", date: "06-03-2025", text: "Added new Parser Guardian.yaml", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "15-01-2023", text: "Added Entity Mapping and remove alertactics Column Name to Analytic Rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "15-01-2023", text: "Added new Analytic Rules and updated existing Analytic Rules and (AIShield) Parser.", contentTypes: ["Analytic Rule","Parser"] },
    ],
  },
  {
    name: "Akamai DataStream CCF",
    entries: [
      { version: "3.0.0", date: "27-11-2026", text: "Initial release. Akamai DataStream 2 web logs CCF connector (StorageAccountBlobContainer) ingesting Akamai edge HTTP access logs from Azure Blob Storage into AkamaiDataStreamWebLog_CL.", contentTypes: [] },
    ],
  },
  {
    name: "Akamai DDOS Protection",
    entries: [
      { version: "3.0.3", date: "28-09-2026", text: "Fixed Akamai CCF pagination by retaining time-window polling for initial requests and sending only offset parameters on subsequent pages, preventing skipped events without blocking connection initialization.", contentTypes: [] },
      { version: "3.0.2", date: "27-08-2026", text: "Updated the AkamaiSIEMEvent parser to decode rule and HTTP header values while preserving events with empty rule fields and retaining encoded source values in Raw-suffixed columns.", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "20-07-2026", text: "Promoted Akamai DDOS CCF data connector from public preview to GA", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "24-06-2026", text: "Created a Data Connector for Akamai DDOS Protection CCF Container with the WAF security events data stream.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Akamai Guardicore",
    entries: [
      { version: "3.0.2", date: "17-11-2026", text: "Fixed workbooks deployment and KQL usage. Fixed workbooks charts. Workload Protection Dashboard: agents count as protected using Centra's own rules; the trend chart shows Protected vs Not protected agents; introduced Agent Issues chart (number of agents per Centra agent status flag, by severity); Asset Coverage section shows powered-on assets with vs without a Guardicore agent over time and newly discovered assets; chart titles show the selected time range. Incident Analysis Dashboard: policy verdicts use Centra's wording and colors.", contentTypes: ["Workbook"] },
      { version: "3.0.1", date: "12-10-2026", text: "Fixed the CCF data connector deployment: the four custom log tables (GuardicoreAgents_CL, GuardicoreAssets_CL, GuardicoreApplications_CL, GuardicorePolicyRules_CL) now use bare resource names so they are created correctly on Connect (previously an unresolved {{workspaceName}} placeholder caused a 404 and the tables were never created).", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "27-04-2026", text: "Initial release of the Akamai Guardicore solution as a Codeless Connector Framework (CCF/CCP) solution. Polls Agents, Assets, Applications, and Policy Rules from Guardicore Centra via DCR-based ingestion (no Azure Function App). Includes the Guardicore-ProcessIncidentEnrichment Microsoft Sentinel incident-creation playbook and the Guardicore-EnrichmentRunner recurrence-triggered companion playbook, both implemented natively in Logic Apps. They write to GuardicoreProcessedIncidents_CL and GuardicoreEnrichingConnections_CL via the Logs Ingestion API to a Data Collection Rule using system-assigned managed identity (no workspace shared key required). Two workbooks: Workload Protection Dashboard and Incident Analysis Dashboard.", contentTypes: ["Playbook","Workbook"] },
    ],
  },
  {
    name: "Akamai Security Events",
    entries: [
      { version: "3.0.2", date: "12-11-2024", text: "Removed Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "08-07-2024", text: "Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "20-09-2023", text: "Addition of new Akamai Security Events AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Alibaba Cloud",
    entries: [
      { version: "3.0.1", date: "24-02-2025", text: "Updated Data Connector Instructions", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "09-09-2024", text: "Updated the python runtime version to 3.11", contentTypes: [] },
    ],
  },
  {
    name: "Alibaba Cloud ActionTrail",
    entries: [
      { version: "3.0.1", date: "22-08-2025", text: "Moving Alibaba Cloud ActionTrail CCF Data Connector to GA.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "07-07-2025", text: "Added Alibaba Cloud Actiontrail CCF connector.", contentTypes: [] },
      { version: "3.0.0", date: "07-07-2025", text: "Added Preview tag to CCF Connector title.", contentTypes: [] },
    ],
  },
  {
    name: "Alibaba Cloud Networking",
    entries: [
      { version: "3.0.2", date: "12-08-2026", text: "CCF data connector going to GA", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "05-04-2026", text: "Fix added all data types to graph queries (line charts on the UX)", contentTypes: [] },
      { version: "3.0.0", date: "16-03-2026", text: "Added Public Preview Alibaba Cloud Networking CCF connector. to support ApiGW, VPC and firewall data", contentTypes: [] },
    ],
  },
  {
    name: "Am I Being Pwned",
    alias: "AmIBeingPwned",
    entries: [
      { version: "3.2.2", date: "15-12-2026", text: "Initial release: CCF data connector for Am I Being Pwned events (alerts, detections, closed threats, lead changes, agent removals), 3 analytic rules with Host and Account entities, 4 hunting queries, 1 workbook", contentTypes: ["Analytic Rule","Hunting Query","Data Connector","Workbook"] },
    ],
  },
  {
    name: "Amazon Web Services",
    entries: [
      { version: "3.2.2", date: "25-10-2026", text: "Added Defender XDR Custom Detections and XDR Workbooks for Amazon Web Services migration, and repackaged the V3.1 solution.", contentTypes: ["Workbook"] },
      { version: "3.0.13", date: "03-09-2026", text: "Added new AWS GuardDuty Hunting Queries for high-severity findings, EKS privilege escalation and credential access, and S3 public exposure; repackaged the solution after incorporating the latest upstream changes.", contentTypes: ["Hunting Query"] },
      { version: "3.0.12", date: "26-08-2026", text: "Updated Analytic Rules AWS_LogTampering.yaml (successful log-tampering, High) and AWS_ClearStopChangeTrailLogs.yaml (failed log-tampering attempts, Low) with expanded event coverage and tiered severity; removed duplicate Analytic Rule AWS_ConfigServiceResourceDeletion.yaml; refreshed the Data Connectors section in the solution UI (createUiDefinition)", contentTypes: ["Analytic Rule","Data Connector"] },
      { version: "3.0.11", date: "11-08-2026", text: "Fixed the AWS WAF Data Connector last-data-received query by removing an invalid test filter.", contentTypes: ["Data Connector"] },
      { version: "3.0.10", date: "19-05-2026", text: "Added non-analytics tier queries to Amazon Web Services S3 Data Connector to support Basic/Auxiliary plan tables.", contentTypes: ["Data Connector"] },
      { version: "3.0.9", date: "18-05-2026", text: "Update AWS Hunting Queries and Workbooks for Quality", contentTypes: ["Hunting Query","Workbook"] },
      { version: "3.0.8", date: "13-01-2026", text: "Updated non-functional links from Analytic rules and Hunting query", contentTypes: ["Analytic Rule","Hunting Query"] },
      { version: "3.0.7", date: "28-07-2025", text: "Fix ChangeToVPC Analytic Rule to ensure it excludes changes to API Gateway", contentTypes: ["Analytic Rule"] },
      { version: "3.0.6", date: "13-06-2025", text: "Updated Amazon Web Services S3 Data connector to include details for the default output format.", contentTypes: ["Data Connector"] },
      { version: "3.0.5", date: "10-02-2025", text: "Repackaged to fix ccp grid showing only 1 record and rename of file", contentTypes: [] },
      { version: "3.0.4", date: "13-12-2024", text: "Updated title of Analytic Rule - AWS_LogTampering.yaml", contentTypes: ["Analytic Rule"] },
      { version: "3.0.3", date: "27-05-2024", text: "Updated Hunting Query AWS_FailedBruteForceS3Bucket.yaml and Analytic Rules for missing TTP", contentTypes: ["Analytic Rule","Hunting Query"] },
      { version: "3.0.2", date: "05-04-2024", text: "Updated awsS3 Data connector, added new Data Type CloudWatch", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "22-12-2023", text: "Added new Analytic Rule (AWS Config Service Resource Deletion Attempts)", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "04-12-2023", text: "Updated Analytical Rule AWS_GuardDuty_template with entity mappings", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "Amazon Web Services NetworkFirewall",
    entries: [
      { version: "3.0.3", date: "03-02-2026", text: "Fix duplicate collectors creation.", contentTypes: [] },
      { version: "3.0.2", date: "19-08-2025", text: "CCF Connector moving to GA.", contentTypes: [] },
      { version: "3.0.1", date: "23-07-2025", text: "Updated AWS Network Firewall Readme file and the associated links for the CCF Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "20-03-2025", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Amazon Web Services Route 53",
    entries: [
      { version: "3.0.1", date: "30-06-2025", text: "Amazon Web Services Route 53 CCF Data Connector moving to GA", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "27-05-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Anvilogic",
    entries: [
      { version: "3.0.0", date: "20-06-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "ANYRUN",
    entries: [
      { version: "3.0.2", date: "10-12-2026", text: "Added TI Lookup Playbooks (ANYRUN-TI-Lookup-URL, ANYRUN-TI-Lookup-IP, and ANYRUN-TI-Lookup-Hash). Added explicit error handling for Key Vault secret retrieval and ANY.RUN API failures", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "02-11-2026", text: "Fixed the location issue in Sentinel-FA/azuredeploy.json and updated logos and images in the respective playbook README.md files.", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "19-10-2026", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Apache HTTP Server",
    alias: "ApacheHTTPServer",
    entries: [
      { version: "3.2.3", date: "18-12-2026", text: "Replace revoked ATT&CK technique IDs in ApacheHTTPServer hunting queries.", contentTypes: ["Hunting Query"] },
      { version: "3.2.2", date: "03-11-2026", text: "Added Defender XDR Custom Detections and XDR Workbook for Apache HTTP Server migration, and repackaged the V3.1 solution.", contentTypes: ["Workbook"] },
      { version: "3.0.3", date: "23-09-2026", text: "Updated the Workbook JSON and refreshed its description.", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "23-07-2026", text: "Fixed Parser (ApacheHTTPServer) to correctly parse negative timezone offsets and honor the offset when setting EventStartTime", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "05-12-2024", text: "Removed Deprecated Data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "13-08-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Apache Log4j Vulnerability Detection",
    entries: [
      { version: "3.2.2", date: "25-10-2026", text: "Added Defender XDR Custom Detections and XDR Workbooks for Apache Log4j Vulnerability Detection migration, and repackaged the V3.1 solution.", contentTypes: ["Workbook"] },
      { version: "3.0.9", date: "02-07-2026", text: "Updated AzureWAFmatching_log4j_vuln Analytical Rule to use columnifexists for the details_message_s column and to project the details_msg_s column", contentTypes: ["Analytic Rule"] },
      { version: "3.0.8", date: "25-08-2025", text: "Hardcoded the Watchlist description to resolve a deployment issue.", contentTypes: [] },
      { version: "3.0.7", date: "21-07-2025", text: "Removed 'BatchImportToSentinel' & Updated 'Log4jIndicatorProcessor' Playbook to handle new STIX action.", contentTypes: ["Playbook"] },
      { version: "3.0.6", date: "21-01-2025", text: "Fixed query in Analytical Rule UserAgentSearch_log4j.yaml.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.5", date: "26-07-2024", text: "Updated Analytical Rule for missing TTP.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.4", date: "31-05-2024", text: "Added missing AMA Data Connector reference in Analytic rules and Hunting Query.", contentTypes: ["Analytic Rule","Hunting Query","Data Connector"] },
      { version: "3.0.3", date: "15-02-2024", text: "Updated the solution to fix Analytic Rules deployment issue.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "07-02-2024", text: "Updated solution description.", contentTypes: [] },
      { version: "3.0.1", date: "02-01-2024", text: "Tagged for dependent solutions for deployment.", contentTypes: [] },
      { version: "3.0.0", date: "06-11-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID.", contentTypes: [] },
    ],
  },
  {
    name: "Arista Awake Security",
    alias: "AristaAwakeSecurity",
    entries: [
      { version: "3.0.1", date: "03-01-2025", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "09-07-2024", text: "Deprecating data connectors.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Armis",
    entries: [
      { version: "3.3.0", date: "23-10-2026", text: "Added Armis Audit Logs data connector (via Codeless Connector Framework) (Preview).", contentTypes: ["Data Connector"] },
      { version: "3.2.0", date: "05-12-2025", text: "Log Ingestion Support.", contentTypes: [] },
      { version: "3.1.1", date: "19-05-2025", text: "Updated Armis AlertActivity and Armis Device Data connectors to add keyvault for storing Armis Access Token and Severity parameter in AlertActivity.", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "11-09-2024", text: "Updated Armis Alerts Data connector to ingest Armis Activities associated with only Armis Alerts.", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "26-08-2024", text: "Updated the python runtime version to 3.11", contentTypes: [] },
      { version: "3.0.2", date: "03-05-2024", text: "Repackaged for parser issue fix on reinstall", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "15-04-2024", text: "Added Deploy to Azure Government button in Data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "03-11-2023", text: "Fixed vulnerability related issue by passing the scret key in the body of the request instead of the param in the data connector and playbook", contentTypes: ["Data Connector","Playbook"] },
    ],
  },
  {
    name: "Armorblox",
    entries: [
      { version: "3.0.1", date: "11-09-2024", text: "Updated the python runtime version to 3.11", contentTypes: [] },
      { version: "3.0.0", date: "23-11-2023", text: "Added entity mapping in Analytical Rule [Armorblox Needs Review Alert]", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "Aruba ClearPass",
    entries: [
      { version: "3.0.3", date: "13-11-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "08-07-2024", text: "Deprecating Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "26-09-2023", text: "Parser link update", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "21-09-2023", text: "Addition of new Aruba ClearPass AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Atlassian Confluence Audit",
    alias: "AtlassianConfluenceAudit",
    entries: [
      { version: "3.0.8", date: "21-09-2026", text: "Updated the Atlassian Confluence Audit data connector with multi-site connection support and scoped API token guidance. Added the ConfluenceAuditLogs alias parser.", contentTypes: ["Data Connector","Parser"] },
      { version: "3.0.7", date: "07-04-2026", text: "Updated Data Connector - *Atlassian Confluence Audit* to change DCR data flows.", contentTypes: ["Data Connector"] },
      { version: "3.0.6", date: "28-07-2025", text: "Removed Deprecated Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.5", date: "06-05-2025", text: "Launching CCP Data Connector - *Atlassian Confluence Audit* from Public Preview to Global Availability.", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "16-04-2025", text: "Updated Parser to support new and old table.", contentTypes: ["Parser"] },
      { version: "3.0.4", date: "16-04-2025", text: "Updated table name in CCP Connector.", contentTypes: [] },
      { version: "3.0.3", date: "21-02-2025", text: "Added new CCP Data Connector 'Atlassian Confluence Audit'.", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "21-02-2025", text: "Added new Parser 'ConfluenceAuditV2'.", contentTypes: ["Parser"] },
      { version: "3.0.2", date: "09-09-2024", text: "Updated the Python runtime version to 3.11 in Data Connector Function APP.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "03-05-2024", text: "Repackaged for Parser issue fix on reinstall.", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "19-07-2023", text: "Updated to enable solution for Azure government.", contentTypes: [] },
    ],
  },
  {
    name: "Atlassian Jira Audit",
    alias: "AtlassianJiraAudit",
    entries: [
      { version: "3.2.4", date: "26-10-2026", text: "Removed unused \"WEBSITE_NODE_DEFAULT_VERSION\": \"~10\" from the Sync-CommentsFunctionApp Playbook deployment configuration.", contentTypes: ["Playbook"] },
      { version: "3.2.3", date: "22-10-2026", text: "Fixed duplicate Custom Detection names and alert titles by correcting the site admin password-change rule name and description in both the Analytic Rule and Custom Detection.", contentTypes: ["Analytic Rule"] },
      { version: "3.2.2", date: "20-10-2026", text: "Added 10 Defender XDR Custom Detections migrated from Analytic Rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.6", date: "13-04-2026", text: "Deprecate Atlassian Jira Audit (using Azure Function)", contentTypes: [] },
      { version: "3.0.5", date: "18-03-2026", text: "Rename to Atlassian Jira Audit (via Codeless Connector Framework)", contentTypes: [] },
      { version: "3.0.4", date: "30-08-2024", text: "Updated parameters for CCP Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "14-08-2024", text: "Data Connector[Atlassian Jira Audit (using REST API)] Globally Available", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "22-05-2024", text: "Added new CCP Data Connector to the Solution", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "16-04-2024", text: "Added Deploy to Azure Goverment button for Government portal in Dataconnector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "06-11-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID.", contentTypes: [] },
    ],
  },
  {
    name: "Atlassian Organization Audit",
    alias: "AtlassianOrganizationAudit",
    entries: [
      { version: "3.0.4", date: "30-09-2026", text: "Updated request and pagination parameters to reduce historical event polling and mitigate API rate limiting.", contentTypes: [] },
      { version: "3.0.3", date: "21-09-2026", text: "Updated the Atlassian Organization Audit data connector to enable multi-select connection management.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "13-08-2026", text: "Promoted the Atlassian Organization Audit data connector to GA.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "12-08-2026", text: "Updated DCR transformKql to derive TimeGenerated from the event time with fallback to now(), and reduced poller timeout to 30 seconds.", contentTypes: [] },
      { version: "3.0.0", date: "06-07-2026", text: "First version of the Atlassian Organization Audit CCF Connector.", contentTypes: [] },
      { version: "3.0.0", date: "06-07-2026", text: "Added Atlassian organization audit events ingestion support using CCF pollers, DCR, and parsers.", contentTypes: ["Parser"] },
    ],
  },
  {
    name: "Attacker Tools Threat Protection Essentials",
    entries: [
      { version: "3.2.2", date: "26-10-2026", text: "Added 5 Defender XDR Custom Detections (AdFind_Usage, CredentialDumpingServiceInstallation, CredentialDumpingToolsFileArtifacts, PowerShell-Abuse, and powershell_empire).", contentTypes: [] },
      { version: "3.0.5", date: "24-09-2026", text: "Updated Analytic Rule PowerShell Encoded Command Execution to support -e, decode Base64 payloads, and evaluate download-cradle indicators against decoded content.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.4", date: "20-07-2026", text: "Added Analytic Rule PowerShell Encoded Command Execution", contentTypes: ["Analytic Rule"] },
      { version: "3.0.3", date: "06-06-2024", text: "Added missing AMA Data Connector reference in Analytic rules and Hunting Queries", contentTypes: ["Analytic Rule","Hunting Query","Data Connector"] },
      { version: "3.0.2", date: "07-02-2024", text: "Tagged for dependent solutions for deployment", contentTypes: [] },
      { version: "3.0.1", date: "23-01-2024", text: "Added subTechniques in Template", contentTypes: [] },
      { version: "3.0.0", date: "06-11-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID.", contentTypes: [] },
    ],
  },
  {
    name: "Australian Cyber Security Centre",
    entries: [
      { version: "3.0.2", date: "08-01-2024", text: "Added support for Organization Unique Identifier in Playbook", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "24-11-2023", text: "Re-developed Playbook according to new requirements.", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "15-11-2023", text: "Updated the Playbook to align with the new requirements.", contentTypes: ["Playbook"] },
    ],
  },
  {
    name: "Auth0",
    entries: [
      { version: "3.2.3", date: "08-12-2026", text: "Fixed duplicate ingestion on initial connection and reconnection, and improved rate-limit handling", contentTypes: [] },
      { version: "3.2.2", date: "20-04-2026", text: "Repackaged the Solution to V3.1 version 3.2.2 and updated Data Connector documentation link.", contentTypes: ["Data Connector"] },
      { version: "3.2.1", date: "23-09-2026", text: "Added OrganizationId, OrganizationName, and SecurityContext fields to the Auth0 Logs (via Codeless Connector Framework) Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.2.0", date: "20-07-2026", text: "Auth0 Logs (via Codeless Connector Framework) Data Connector now supports collecting from multiple Auth0 hosts (multi-domain) and tags each record with the Auth0Domain column", contentTypes: ["Data Connector"] },
      { version: "3.1.5", date: "13-04-2026", text: "Deprecate Auth0 Logs (using Azure Function)", contentTypes: [] },
      { version: "3.1.4", date: "30-03-2026", text: "Fix space in name, Rename to Auth0 Logs (via Codeless Connector Framework)", contentTypes: [] },
      { version: "3.1.3", date: "20-03-2026", text: "Rename to Auth0 Logs(via Codeless Connector Framework)", contentTypes: [] },
      { version: "3.1.2", date: "10-02-2025", text: "Advancing CCP Data Connector from Public preview to Global Availability.", contentTypes: ["Data Connector"] },
      { version: "3.1.1", date: "22-01-2025", text: "Added Preview tag to CCP Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "13-12-2024", text: "Added new CCP Data Connector to the Solution", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "24-08-2024", text: "Updated the Data Connector Function app python runtime version to 3.11", contentTypes: ["Data Connector"] },
      { version: "2.0.0", date: "11-12-2023", text: "Added new Parser (Auth0AM)", contentTypes: ["Parser"] },
    ],
  },
  {
    name: "Authomize",
    entries: [
      { version: "3.0.0", date: "12-12-2023", text: "Added Entity Mapping to Analytic rules", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "AWS Access Logs",
    alias: "AWS_AccessLogs",
    entries: [
      { version: "3.2.2", date: "02-11-2026", text: "Migrated and repackaged AWS S3 Server Access Log Data Connector solution with V3.1 packaging.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "05-02-2026", text: "Resolved vulnerability reported in AWS Access log in CloudFoundation template file.", contentTypes: [] },
      { version: "3.0.1", date: "10-06-2025", text: "AWS S3 Server Access Log CCF Data Connector Moving to GA.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "08-08-2025", text: "Initial Solution Release.", contentTypes: [] },
      { version: "3.0.0", date: "08-08-2025", text: "New CCF Data Connector for AWS_AccessLogs.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "AWS Athena",
    alias: "AWSAthena",
    entries: [
      { version: "3.0.2", date: "12-01-2026", text: "The Python version for FunctionAppConnector has been updated.", contentTypes: [] },
      { version: "3.0.1", date: "09-08-2024", text: "Updated Playbook post deployement steps", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "29-01-2024", text: "App insights to LA change in data connector and repackage", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "AWS CloudFront",
    entries: [
      { version: "3.2.2", date: "02-11-2026", text: "Packaged AWS CloudFront solution to V3.1 schema (3.2.2).", contentTypes: [] },
      { version: "3.0.0", date: "24-06-2025", text: "Initial Solution Release.", contentTypes: [] },
      { version: "3.0.0", date: "24-06-2025", text: "Added new CCF Data Connector 'AWSCloudFrontLog_CCF'", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "AWS EKS",
    entries: [
      { version: "3.1.0", date: "15-09-2026", text: "Moved the AWS EKS Data Connector from preview to general availability.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "12-03-2026", text: "Initial Solution Release.", contentTypes: [] },
      { version: "3.0.0", date: "12-03-2026", text: "New CCF Data Connector 'AWS EKS'.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "12-03-2026", text: "Enables ingestion of Amazon Elastic Kubernetes Service audit logs into Microsoft Sentinel for comprehensive security monitoring and threat detection.", contentTypes: [] },
    ],
  },
  {
    name: "AWS ELB",
    entries: [
      { version: "3.0.1", date: "23-04-2026", text: "Moved AWS ELB solution to GA (availability isPreview set to false).", contentTypes: [] },
      { version: "3.0.0", date: "20-03-2026", text: "Initial Solution Release - Public Preview. New CCF Data Connector for AWS Elastic Load Balancing. Includes ingestion of ALB access logs, NLB access logs, and NLB/GLB flow logs. Added 3 Parsers for AWSALBAccessLogs, AWSNLBAccessLogs, AWSELBFlowLogs.", contentTypes: ["Data Connector","Parser"] },
    ],
  },
  {
    name: "AWS Security Hub",
    entries: [
      { version: "3.2.2", date: "03-11-2026", text: "Added Defender XDR Custom Detections for AWS Security Hub Analytic Rules and packaged V3.1 solution.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.4", date: "11-06-2026", text: "Updated content ID and version for the AWS Security Hub solution.", contentTypes: [] },
      { version: "3.0.3", date: "27-05-2026", text: "Adding new Workbook for AWS Security Hub Compliance", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "27-08-2025", text: "AWS Security Hub added Analytical Rule and Hunting Queries", contentTypes: ["Analytic Rule","Hunting Query"] },
      { version: "3.0.1", date: "27-06-2025", text: "AWS Security Hub CCF Data Connector moving to GA", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "14-05-2025", text: "New Data Connector, Pre Release", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "AWS Systems Manager",
    entries: [
      { version: "3.0.2", date: "14-01-2026", text: "Fixed AWS-SSM-GetInstancePatches Playbook and updated Function App pagination", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "29-01-2024", text: "App insights to LA change in data connector and repackage", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "AWS VPC Flow Logs",
    entries: [
      { version: "3.0.0", date: "25-07-2025", text: "New Data Connector, Preview", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Azure Activity",
    entries: [
      { version: "3.2.2", date: "25-10-2026", text: "Rewrote let ... = dynamic([...]) and mv-apply in Defender XDR Custom Detection NRT_Creation_of_Expensive_Computes_in_Azure.yaml into streaming-compatible predicates so Continuous (PT0S) rule enablement succeeds in the Defender XDR NRT streaming engine.", contentTypes: [] },
      { version: "3.2.1", date: "14-10-2026", text: "Added 2 Defender XDR Workbooks (AzureActivity.json, AzureServiceHealthWorkbook.json) and updated 14 disabled Defender XDR Custom Detections to version 3.2.1 with reviewed migration dependencies and offline structural validation.", contentTypes: ["Workbook"] },
      { version: "3.1.2", date: "12-10-2026", text: "Added 14 disabled Defender XDR Custom Detections with reviewed migration assumptions and offline structural validation. Runtime and alert parity validation were not performed.", contentTypes: [] },
      { version: "3.0.4", date: "25-02-2026", text: "Updated description_detailed for the Rare_Custom_Script_Extension Hunting Query.", contentTypes: ["Hunting Query"] },
      { version: "3.0.3", date: "19-02-2025", text: "Added new Workbook Azure Service Health to the Solution and added new Hunting query Machine_Learning_Creation.yaml.", contentTypes: ["Hunting Query","Workbook"] },
      { version: "3.0.3", date: "19-02-2025", text: "Added new Analytic Rule Machine_Learning_Creation.yaml", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "21-02-2024", text: "Modified Entity Mappings of Analytic Rules", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "23-01-2024", text: "Added subTechniques in Template", contentTypes: [] },
      { version: "3.0.0", date: "06-11-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID.", contentTypes: [] },
      { version: "3.0.0", date: "06-11-2023", text: "Optimized the Analytic Rule query logic to achieve expected results", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "Azure Cloud NGFW by Palo Alto Networks",
    entries: [
      { version: "3.0.2", date: "09-01-2025", text: "Updated query of Analytic Rules and fixed failing queries of Workbooks", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.1", date: "02-12-2024", text: "Updated Data Connector Ids for dependent content", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "15-02-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Azure DDoS Protection",
    entries: [
      { version: "3.2.2", date: "19-10-2026", text: "Added Defender XDR Custom Detections (AttackSourcesPPSThreshold.yaml, AttackSourcesPercentThreshold.yaml) and Defender XDR Workbook (AzDDoSStandardWorkbook.json) migrated to Advanced Hunting with preserved Azure Resource Graph queries and cross-surface AzureDiagnostics field resolution.", contentTypes: ["Workbook"] },
      { version: "2.0.4", date: "15-05-2024", text: "Updated Workbook (AzDDoSStandardWorkbook.json) and Solution package metadata.", contentTypes: ["Workbook"] },
      { version: "2.0.3", date: "01-02-2024", text: "Updated Analytic Rules and Workbook queries for Azure DDoS Protection.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "2.0.2", date: "10-10-2023", text: "Updated Data Connector and Workbook definitions.", contentTypes: ["Data Connector","Workbook"] },
      { version: "2.0.1", date: "15-06-2023", text: "Minor updates to Analytic Rules and Workbook template.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "2.0.0", date: "13-05-2022", text: "Initial Solution release for Azure DDoS Protection with Data Connector, Workbook, and Analytic Rules.", contentTypes: ["Analytic Rule","Data Connector","Workbook"] },
    ],
  },
  {
    name: "Azure DevOps Auditing",
    alias: "AzureDevOpsAuditing",
    entries: [
      { version: "3.2.2", date: "20-10-2026", text: "Added 18 XDR Detections and updated Analytical Rules for Defender XDR migration", contentTypes: ["Analytic Rule"] },
      { version: "3.0.10", date: "07-10-2026", text: "Updated Data Connector to support connecting multiple Azure DevOps organizations, each as its own connection in a single workspace.", contentTypes: ["Data Connector"] },
      { version: "3.0.9", date: "17-04-2026", text: "Updated Polling Config to fix parameter mismatch", contentTypes: [] },
      { version: "3.0.8", date: "26-01-2026", text: "Updated Data Connector to support dynamic Redirect URI", contentTypes: ["Data Connector"] },
      { version: "3.0.7", date: "22-01-2026", text: "Updated solution description by eliminating legacy streaming text", contentTypes: [] },
      { version: "3.0.6", date: "19-06-2025", text: "Updated Data Connector instructions to include a note about User permissions.", contentTypes: ["Data Connector"] },
      { version: "3.0.5", date: "05-05-2025", text: "Updated Data Connector instructions.", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "15-04-2025", text: "Added new CCP Connector - Azure DevOps Audit Logs.", contentTypes: [] },
      { version: "3.0.3", date: "16-07-2024", text: "Updated the Analytic rules for missing TTP.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "23-01-2024", text: "Updated the solution to fix Analytic Rules deployment issue.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "27-11-2023", text: "Added new Entity Mappings to Analytic Rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "06-11-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID.", contentTypes: [] },
    ],
  },
  {
    name: "Azure Firewall",
    entries: [
      { version: "3.2.2", date: "25-10-2026", text: "Added Defender XDR Custom Detections and XDR Workbooks for Sentinel to Defender XDR migration.", contentTypes: ["Workbook"] },
      { version: "3.0.7", date: "07-10-2026", text: "Fixed false positives in Abnormal Port to Protocol and SeveralDenyActionsRegistered rules when using AZFWNetworkRule table", contentTypes: [] },
      { version: "3.0.6", date: "06-05-2026", text: "Updated Analytical Rules and Hunting Queries to Quality improvements.", contentTypes: ["Analytic Rule","Hunting Query"] },
      { version: "3.0.5", date: "13-02-2026", text: "Updated Analytic Rule to cover missing TTPs. Extended detection for FQDN and Destination IP across multiple sources and added new Analytic Rule for improved TI destination coverage.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.4", date: "12-02-2024", text: "Updated Analytical Rule", contentTypes: ["Analytic Rule"] },
      { version: "3.0.3", date: "17-01-2024", text: "Updated Azure Firewall Data Connector to support resource specific logs.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "15-12-2023", text: "Updated query in Analytical Rule (Port Scan)", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "21-11-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID.", contentTypes: [] },
      { version: "3.0.0", date: "20-07-2023", text: "Updated Workbook template to remove unused variables.", contentTypes: ["Workbook"] },
    ],
  },
  {
    name: "Azure Key Vault",
    entries: [
      { version: "3.2.2", date: "25-10-2026", text: "Added Defender XDR Custom Detections and XDR Workbooks for Azure Key Vault migration, and repackaged the V3.1 solution.", contentTypes: ["Workbook"] },
      { version: "3.0.3", date: "25-10-2024", text: "Updated description of CreateUi and Analytic Rule", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "14-02-2024", text: "Updated Entity Mapping for KeyVaultSensitiveOperations and NRT_KeyVaultSensitiveOperations Analytic Rules to render the GUID information correctly", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "01-02-2024", text: "Updated ObjectGuid Identifier with Name (KeyvaultMassSecretRetrieval) Analytic Rule to render the GUID information correctly", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "03-01-2024", text: "Added field ResourceId in (KeyvaultMassSecretRetrieval) Analytic Rule for proper Entity Mapping", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "Azure kubernetes Service",
    entries: [
      { version: "3.2.2", date: "19-10-2026", text: "Added Defender XDR Workbook (AksSecurity.json) migrated to Advanced Hunting and preserved Azure Resource Graph queries.", contentTypes: ["Workbook"] },
      { version: "2.0.2", date: "15-05-2024", text: "Initial Solution release with Workbook, Hunting Queries, and Data Connector for Azure Kubernetes Service.", contentTypes: ["Hunting Query","Data Connector","Workbook"] },
    ],
  },
  {
    name: "Azure Resource Graph",
    entries: [
      { version: "3.0.3", date: "30-04-2026", text: "Added Preview tag for ARGRoleDefinitions table", contentTypes: [] },
      { version: "3.0.2", date: "01-04-2026", text: "Update all ARG Tables' name to align with those in Table management part", contentTypes: [] },
      { version: "3.0.1", date: "10-03-2026", text: "Add a new table ARG Role Definitions for ARG Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "20-06-2025", text: "Releasing a new ARG Data Connector Solution in Content Hub and Data Connector gallery.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Azure Security Benchmark",
    alias: "AzureSecurityBenchmark",
    entries: [
      { version: "3.2.2", date: "20-10-2026", text: "Added Defender XDR Custom Detection for Azure Security Benchmark Posture Changed and packaged with V3.1.", contentTypes: [] },
      { version: "3.0.5", date: "29-05-2026", text: "Updated Azure Security Benchmark workbook and Analytic Rules.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.4", date: "13-04-2026", text: "Updated Azure Security Benchmark label and queries.", contentTypes: [] },
      { version: "3.0.3", date: "10-09-2025", text: "Removed the network map from the workbook.", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "12-04-2024", text: "Updated Entity Mappings", contentTypes: [] },
      { version: "3.0.1", date: "24-01-2023", text: "Updated the solution to fix Analytic Rules deployment issue", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "28-11-2023", text: "Changes for rebranding from Azure Active Directory to Microsoft Entra ID & MS 365 Defender to MS Defender XDR", contentTypes: [] },
      { version: "3.0.0", date: "28-11-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID & MS 365 Defender to MS Defender XDR", contentTypes: [] },
    ],
  },
  {
    name: "Azure SQL Database solution for sentinel",
    entries: [
      { version: "3.2.2", date: "20-10-2026", text: "Added Defender XDR Custom Detections migrated from Analytic Rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "11-06-2026", text: "Updated description of CreateUi", contentTypes: [] },
      { version: "3.0.0", date: "11-06-2026", text: "updates Azure SQL Hunting Queries and Analytic Rule", contentTypes: ["Analytic Rule","Hunting Query"] },
    ],
  },
  {
    name: "Azure Storage",
    entries: [
      { version: "3.0.0", date: "31-07-2026", text: "Updated Solution to version 3.0.0 by migrating from TemplateSpec to contentTemplates/contentPackages", contentTypes: [] },
    ],
  },
  {
    name: "Azure Web Application Firewall (WAF)",
    entries: [
      { version: "3.2.3", date: "19-04-2026", text: "Updated Analytic Rules and XDR Detections to correlate WAF detections with anomaly-score blocks.", contentTypes: ["Analytic Rule"] },
      { version: "3.2.2", date: "17-04-2026", text: "Added Defender XDR detections and workbooks for V3.1 packaging.", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "06-02-2025", text: "Extracting transactionId_g and hostname_s from the AdditionalFields column using parse_json and Removing the now unavailable details_message_s and details_data_s fields from Analytic Rules App Gateway WAF - SQLi Detection and App Gateway WAF - XSS Detection.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "10-06-2024", text: "Added new Analytic Rules [App Gateway WAF - SQLi Detection and App Gateway WAF - XSS Detection]", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "21-12-2023", text: "Added ResourceProvide condition as it is standard for Application Gateway WAF logs", contentTypes: [] },
    ],
  },
  {
    name: "Barracuda CloudGen Firewall",
    entries: [
      { version: "3.0.2", date: "19-12-2024", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "18-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "12-10-2023", text: "The support information is revised/updated.", contentTypes: [] },
    ],
  },
  {
    name: "Barracuda WAF",
    entries: [
      { version: "3.1.0", date: "11-12-2026", text: "Added the REST API v3.2 CCF Data Connector and five Parsers, with migration guidance for the deprecated legacy agent connector. Updated solution publishing metadata to Microsoft.", contentTypes: ["Data Connector","Parser"] },
      { version: "3.0.0", date: "09-07-2024", text: "Deprecating data connectors.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "BeyondTrust PM Cloud",
    alias: "BeyondTrustPMCloud",
    entries: [
      { version: "3.0.0", date: "31-10-2025", text: "Initial Release", contentTypes: [] },
    ],
  },
  {
    name: "Big ID",
    alias: "BigID",
    entries: [
      { version: "3.1.0", date: "23-11-2026", text: "Updated BigID DSPM CCF Data Connector to ingest DSPM cases (BigIDDSPMCases_CL), classifier inventory (BigIDDSPMCaseClassifiers_CL), and on-demand full catalog evidence (BigIDDSPMEvidence_CL), added BigIDDSPMCases KQL Parser, interactive BigIDDSPMOverview Workbook, and on-demand 1,000-object catalog evidence Playbook (BigID-GetCaseAssetEvidence).", contentTypes: ["Data Connector","Playbook","Workbook","Parser"] },
      { version: "3.0.1", date: "28-06-2026", text: "Catalog query adjusted to fix an issue where CCF doesn't poll any catalog object in specific environments", contentTypes: [] },
      { version: "3.0.0", date: "13-01-2026", text: "First version of a BigID DSPM CCF Connector.", contentTypes: [] },
      { version: "3.0.0", date: "13-01-2026", text: "BigID DSPM CCF Connector now using JWT user token authentication", contentTypes: [] },
      { version: "3.0.0", date: "13-01-2026", text: "BigID DSPM Asset expansion and mapping", contentTypes: [] },
    ],
  },
  {
    name: "Bitglass",
    entries: [
      { version: "3.2.2", date: "01-11-2026", text: "Migrated Analytic Rules and Workbooks to Microsoft Defender XDR detections and workbooks.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.0", date: "21-10-2024", text: "Updated the python runtime version to 3.11 and updated functional URL", contentTypes: [] },
    ],
  },
  {
    name: "Bitsight",
    alias: "BitSight",
    entries: [
      { version: "3.2.0", date: "15-06-2026", text: "Replaced legacy Function App connector with two Codeless Connector Framework (CCF) connectors: BitSight Security Events (Alerts, Breaches, Findings) and BitSight Security Statistics (CompanyDetails, CompanyRatingDetails, DiligenceHistoricalStatistics, DiligenceStatistics, ObservationStatistics, IndustrialStatistics, VulnerabilitiesFindingsSummary, FindingsSummary). Added parsers for BitSightCompanyRatingDetails and BitSightVulnerabilitiesFindingsSummary. Updated Function App UI page for Log Ingestion API.", contentTypes: ["Parser"] },
      { version: "3.1.1", date: "22-04-2026", text: "Updated Solution Package with the fix of solutionId", contentTypes: [] },
      { version: "3.1.0", date: "31-03-2026", text: "Updated the python runtime version to 3.12. Added support for Log Ingestion API and updated parsers accordingly.", contentTypes: ["Parser"] },
      { version: "3.1.0", date: "31-03-2026", text: "Reverted the solution id to fix the BitSight Solution publishing issue.", contentTypes: [] },
      { version: "3.0.2", date: "26-07-2024", text: "Update Analytic rules for missing TTP", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "15-04-2024", text: "Added Bitsight prefix in data tables name", contentTypes: [] },
      { version: "3.0.0", date: "23-01-2024", text: "Updated Data Connector code with the fix of Pagination and Checkpoint related issue", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Bitwarden",
    entries: [
      { version: "3.0.1", date: "11-12-2026", text: "Deployment UI now shows the region picker, which fixes the \"location\" validation error on install. Added descriptions to the custom tables and columns. Updated the parser API version and the data connector parameter types.", contentTypes: ["Data Connector","Parser"] },
      { version: "3.0.0", date: "07-06-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Blackberry CylancePROTECT",
    entries: [
      { version: "3.0.1", date: "23-12-2024", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "18-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Blacklens",
    entries: [
      { version: "3.0.2", date: "13-04-2026", text: "Fix invalid secureData on ParseJson action.", contentTypes: [] },
      { version: "3.0.1", date: "30-03-2026", text: "Bug fix.", contentTypes: [] },
      { version: "3.0.0", date: "16-02-2026", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "BlinkOps",
    entries: [
      { version: "3.0.2", date: "06-08-2025", text: "Updated Playbooks with a minor version bump, improved webhook payload handling, and enhanced documentation and support metadata.", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "10-07-2025", text: "Addition of a new playbook", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "20-05-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "BloodHound Enterprise",
    entries: [
      { version: "3.2.2", date: "12-06-2026", text: "Updated Data Connector documentation, API credential instructions, and metric queries; updated Azure deployment URL, solution/connector IDs, and custom table definitions.", contentTypes: ["Data Connector"] },
      { version: "3.2.2", date: "12-06-2026", text: "Updated BloodHound Enterprise solution logo (BHE_Logo.svg) to align with current branding.", contentTypes: [] },
      { version: "3.2.2", date: "12-06-2026", text: "Enhanced Workbooks by adding a 30-day timeContext to parameter queries, replacing default values that caused queries to fail.", contentTypes: ["Workbook"] },
      { version: "3.2.1", date: "13-01-2026", text: "Updated WEBSITE_RUN_FROM_PACKAGE to use Microsoft-managed aka.ms URL", contentTypes: [] },
      { version: "3.2.0", date: "15-09-2025", text: "Added two extra Workbooks (Finding Trends & Posture History). Upgraded Data Connector to Azure Function.", contentTypes: ["Data Connector","Workbook"] },
      { version: "3.1.2", date: "25-02-2025", text: "Bump version for portal deployment", contentTypes: [] },
      { version: "3.1.1", date: "01-02-2025", text: "Fixed compilation error in golang Data Connector function app. Removed non-working function app installation hint, the workspace name.", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "17-11-2024", text: "Updated Solution: table schema updated, new Workbooks, new golang Data Connector function app uses bloodhound-golang-sdk", contentTypes: ["Data Connector","Workbook"] },
      { version: "3.0.0", date: "20-07-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "BlueVoyant Anthropic ClaudeCompliance",
    entries: [
      { version: "3.0.1", date: "30-06-2026", text: "Added many Claude Compliance API activity-specific fields, needed for hunting and rules in Sentinel, to the table schema and DCR. The request_body column has been removed due to the possibility that it could contain sensitive data. The Claude Compliance connector has been updated to version 1.0.1.", contentTypes: [] },
      { version: "3.0.0", date: "15-06-2026", text: "Initial release of the BlueVoyant Anthropic Claude Compliance solution for Microsoft Sentinel, including a Codeless Connector Framework (CCF) data connector that ingests Claude Compliance API activity into the BV_ClaudeCompliance_ComplianceActivities_CL table.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Box",
    entries: [
      { version: "3.2.0", date: "10-12-2026", text: "Added multi-enterprise support to the Box CCF Data Connector with independent connections and Enterprise ID attribution for new connections; existing connections continue collecting unchanged. The connection pane submits client credentials directly and uses the Add connection button label.", contentTypes: ["Data Connector"] },
      { version: "3.1.9", date: "07-12-2026", text: "Fixed CCF Data Connector Enterprise ID parameterization during OAuth2 authentication and aligned the DCR session_id type with the BoxEventsV2_CL destination table schema.", contentTypes: ["Data Connector"] },
      { version: "3.1.8", date: "02-12-2026", text: "Updated Analytic Rule Box - Abnormal user activity so it compares each user's last hour with their own hourly baseline over the previous 14 days.", contentTypes: ["Analytic Rule"] },
      { version: "3.1.7", date: "19-10-2026", text: "Updated rule to compare the new user's email domain with the corporate domain from SrcUserUpn, normalizing both to lowercase.", contentTypes: [] },
      { version: "3.1.6", date: "11-08-2026", text: "Added top-level action_by ingestion and exposed recorded_at through the parser.", contentTypes: ["Parser"] },
      { version: "3.1.5", date: "09-07-2026", text: "Updated Parser and CCF Data Connector DCR.", contentTypes: ["Data Connector","Parser"] },
      { version: "3.1.4", date: "13-04-2026", text: "Deprecate Box Events (using Azure Function)", contentTypes: [] },
      { version: "3.1.3", date: "24-03-2026", text: "Rename to Box Events (via Codeless Connector Framework)", contentTypes: [] },
      { version: "3.1.2", date: "29-10-2025", text: "Updated KQL queries in Workbook to use EventEndTime instead of TimeGenerated for time-based filtering", contentTypes: ["Workbook"] },
      { version: "3.1.1", date: "10-02-2025", text: "Advancing CCP Data Connector from Public preview to Global Availability.", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "06-12-2024", text: "Added new CCP Data Connector and modified Parser.", contentTypes: ["Data Connector","Parser"] },
      { version: "3.0.1", date: "18-08-2023", text: "Added text 'using Azure Functions' in Data Connector page.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "19-07-2023", text: "Manual deployment instructions updated for Data Connector.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Broadcom SymantecDLP",
    entries: [
      { version: "3.0.3", date: "27-11-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "08-07-2024", text: "Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "01-09-2023", text: "Addition of new Broadcom SymantecDLP AMA Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "27-07-2023", text: "Corrected the links in the solution.", contentTypes: [] },
    ],
  },
  {
    name: "Business Email Compromise - Financial Fraud",
    entries: [
      { version: "3.2.4", date: "27-11-2026", text: "Repackaged solution for PR #15290 (package refresh and metadata alignment).", contentTypes: [] },
      { version: "3.2.3", date: "22-10-2026", text: "Removed unsupported AWS S3 Custom Detection (SuspiciousAccessOfBECRelatedDocumentsInAWSS3Buckets.yaml).", contentTypes: [] },
      { version: "3.0.11", date: "26-10-2026", text: "Fixed time-window and join logic in Hunting Query Risky Sign-in with new MFA method", contentTypes: ["Hunting Query"] },
      { version: "3.0.10", date: "10-11-2025", text: "Update in Analytical Rule alert description", contentTypes: ["Analytic Rule"] },
      { version: "3.0.9", date: "05-06-2024", text: "Analytical Rule description updated", contentTypes: ["Analytic Rule"] },
      { version: "3.0.8", date: "04-04-2024", text: "Updated Entity Mappings", contentTypes: [] },
      { version: "3.0.7", date: "28-02-2024", text: "Removed usage of BlastRadius from Hunting Queries", contentTypes: ["Hunting Query"] },
      { version: "3.0.6", date: "16-02-2024", text: "Updated the solution to fix Analytic Rules deployment issue", contentTypes: ["Analytic Rule"] },
      { version: "3.0.5", date: "08-02-2024", text: "Tagged for dependent solutions for deployment", contentTypes: [] },
      { version: "3.0.4", date: "10-01-2024", text: "Updated Analytic Rule (AuthenticationMethodChangedforPrivilegedAccount.yaml)", contentTypes: ["Analytic Rule"] },
      { version: "3.0.3", date: "23-11-2023", text: "Updated description of Hunting query", contentTypes: ["Hunting Query"] },
      { version: "3.0.2", date: "06-11-2023", text: "Changes for rebranding from Microsoft 365 Defender to Microsoft Defender XDR", contentTypes: [] },
      { version: "3.0.1", date: "03-11-2023", text: "Updated Analytic Rule datatype and descriptions for Hunting queries", contentTypes: ["Analytic Rule","Hunting Query"] },
      { version: "3.0.0", date: "07-08-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Cato Networks",
    alias: "CatoNetworks",
    entries: [
      { version: "3.0.0", date: "18-08-2026", text: "Initial CCF Push connector for Cato events.", contentTypes: [] },
    ],
  },
  {
    name: "Cayosoft Guardian",
    entries: [
      { version: "3.0.0", date: "15-07-2026", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Censys",
    entries: [
      { version: "3.0.1", date: "05-10-2026", text: "Added Host Enrichment API support in Host Enrichment Playbooks and updated Add Incident Comment Playbook", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "06-04-2026", text: "Added Support for Related Infrastructure Playbook and Workbook", contentTypes: ["Playbook","Workbook"] },
      { version: "3.0.0", date: "05-03-2026", text: "Initial Solution for Censys with Playbooks and Workbook", contentTypes: ["Playbook","Workbook"] },
    ],
  },
  {
    name: "Censys Supplier Risk",
    entries: [
      { version: "3.0.0", date: "29-10-2026", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Check Point AI Agent Security",
    entries: [
      { version: "3.2.2", date: "06-12-2026", text: "Initial release of the Check Point AI Agent Security data connector. Sends the risks Check Point identifies on AI agents to the Microsoft-managed PartnerRiskEvents shared table through the Azure Monitor Logs Ingestion API; no custom table is created. The data collection rule renames ResourceId, ResourceType and ResourceName to TargetResourceId, TargetResourceType and TargetResourceName.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Check Point CloudGuard CNAPP",
    entries: [
      { version: "3.0.0", date: "18-11-2024", text: "Initial Solution release", contentTypes: [] },
    ],
  },
  {
    name: "Check Point Cyberint Alerts",
    entries: [
      { version: "3.2.0", date: "18-09-2026", text: "• Two-way status sync between Argos and Microsoft Sentinel; the newest change wins. New Check_Point_EM_InboundStatusSync playbook, and Check_Point_EM_AutomationRules is now part of the package.", contentTypes: ["Playbook"] },
      { version: "3.2.0", date: "18-09-2026", text: "• New analytic rule, Argos alerts to incidents, replaces the Check_Point_EM_Importer playbook, which could not ingest because the Logs Ingestion API does not support the SecurityAlert table.", contentTypes: ["Analytic Rule","Playbook"] },
      { version: "3.2.0", date: "18-09-2026", text: "• Data connector polls on update_date and requests 100 alerts per page.", contentTypes: ["Data Connector"] },
      { version: "3.2.0", date: "18-09-2026", text: "• Fixed Argos calls failing with HTTP 401, the status update endpoint, ref_id extraction, and the status and closure reason mapping.", contentTypes: [] },
      { version: "3.2.0", date: "18-09-2026", text: "• Upgrading from 3.1.x requires reconnecting the data connector and recreating the sync playbooks; see the solution README.", contentTypes: ["Data Connector","Playbook"] },
      { version: "3.1.4", date: "08-09-2026", text: "Fixed Check_Point_EM_Importer playbook creation failing with InvalidTemplate: Unable to parse language expression '': expected token 'Identifier' and actual 'EndOfData'. The empty Entities JSON array literal in the SecurityAlert ingestion body was interpreted by ARM as an empty template expression; it is now emitted via string(createArray()) in both the solution package and the standalone playbook template.", contentTypes: ["Playbook"] },
      { version: "3.1.3", date: "21-08-2026", text: "Fixed ARM template expression escaping in nested content templates (stray ] in dcrConfig and playbook expressions) that caused data connector Connect deployment to fail with a template language expression parse error.", contentTypes: ["Data Connector","Playbook"] },
      { version: "3.1.3", date: "21-08-2026", text: "Fixed alerts polling request body to send strict JSON (double-quoted): the Argos API now rejects single-quoted bodies with 422 Unprocessable Entity.", contentTypes: [] },
      { version: "3.1.3", date: "21-08-2026", text: "Fixed connection template parameter defaults: placeholder values (e.g. \"severity\") leaked into the API request body when optional connector fields were left empty, failing the connectivity check with 422 (invalid severity enum). Optional filters now default to empty and are omitted from the request.", contentTypes: [] },
      { version: "3.1.2", date: "02-06-2026", text: "Updated support contact information and documentation links.", contentTypes: [] },
      { version: "3.1.0", date: "10-03-2026", text: "Update Data Connector, add bi-directional sync playbooks, analytic rule (ingestion anomaly), workbook (alert overview & sync health), and automation rules.", contentTypes: ["Analytic Rule","Data Connector","Playbook","Workbook"] },
      { version: "3.0.0", date: "17-06-2025", text: "Initial Solution release.", contentTypes: [] },
    ],
  },
  {
    name: "Check Point Cyberint IOC",
    entries: [
      { version: "3.0.5", date: "21-08-2026", text: "Fixed ARM template expression escaping in the data connector polling config (stray ]) that caused the Connect deployment to fail with a template language expression parse error.", contentTypes: ["Data Connector"] },
      { version: "3.0.5", date: "21-08-2026", text: "Fixed feed polling request body to send strict JSON (double-quoted): the Argos API now rejects single-quoted bodies with 422 Unprocessable Entity.", contentTypes: [] },
      { version: "3.0.4", date: "02-06-2026", text: "Updated support contact information and documentation links.", contentTypes: [] },
      { version: "3.0.2", date: "03-04-2026", text: "Fixed table schema definition causing connector creation failure.", contentTypes: [] },
      { version: "3.0.2", date: "03-04-2026", text: "Fixed apiEndpoint URL construction (removed duplicate https:// prefix).", contentTypes: [] },
      { version: "3.0.2", date: "03-04-2026", text: "Added Customer Name configuration field.", contentTypes: [] },
      { version: "3.0.2", date: "03-04-2026", text: "Improved connector UI with field descriptions, placeholders, and password masking for API Token.", contentTypes: [] },
      { version: "3.0.2", date: "03-04-2026", text: "Updated connector description and prerequisites text.", contentTypes: [] },
      { version: "3.0.1", date: "12-09-2025", text: "Replaces the variable reference for graphQueriesTableName with the explicit table name 'iocsent_CL'", contentTypes: [] },
      { version: "3.0.0", date: "17-06-2025", text: "Initial Solution release.", contentTypes: [] },
    ],
  },
  {
    name: "Check Point EM ThreatCloud Intelligence Feed",
    entries: [
      { version: "3.0.1", date: "05-08-2026", text: "Shortened solution/offer ID to meet Partner Center Offer ID limits (50 chars, no dots).", contentTypes: [] },
      { version: "3.0.0", date: "02-06-2026", text: "Initial Solution release.", contentTypes: [] },
    ],
  },
  {
    name: "Checkpoint Email Security",
    entries: [
      { version: "3.0.3", date: "01-12-2026", text: "Corrected API key guidance in the Data Connector page and README: audit logs require an Infinity Portal service API key (not Logs as a Service); security events and exceptions use an Email & Collaboration service key.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "08-10-2026", text: "Fixed CheckPointEmailSecurityEvents pagination by sending the scroll ID under requestData, reduced duplicate exception data with daily polling and deduplicating parsers, set API request timeouts to 30 seconds for connectivity-check compatibility, and added DCR dependencies on all custom tables to prevent first-deployment races.", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "21-07-2026", text: "Promote CCF Data Connector to GA.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "08-07-2026", text: "Initial release. Added Data Connector for Check Point Email Security (via Codeless Connector Framework) ingesting Security Events, Anti-Phishing Exceptions, Spam Exceptions, and Audit Logs data streams.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Checkpoint Harmony Email and Collaboration",
    entries: [
      { version: "3.0.0", date: "11-03-2026", text: "Initial Solution Release — includes Data Connector (CCP/Push), Analytic Rule, Hunting Queries (5), and Playbook (Quarantine)", contentTypes: ["Analytic Rule","Hunting Query","Data Connector","Playbook"] },
    ],
  },
  {
    name: "Cisco ACI",
    entries: [
      { version: "3.0.1", date: "24-12-2024", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "23-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Cisco ASA",
    alias: "CiscoASA",
    entries: [
      { version: "3.2.1", date: "14-10-2026", text: "Updated three disabled Defender XDR Custom Detections with preserved entity-mapping approvals and added one converted Defender Workbook (Cisco.json) bound to CommonSecurityLog (CiscoAsaAma). Offline content validation passed; runtime, alert parity, workbook UI, and provider acceptance remain unverified.", contentTypes: ["Workbook"] },
      { version: "3.1.3", date: "13-10-2026", text: "Added workload, data-type, and connector prerequisite records to all three disabled XDR Custom Detections. Updated XDR content versions to 3.1.3 and V3.1 packaging to include resolved package/content provenance in installation and Content Hub registration records.", contentTypes: [] },
      { version: "3.1.2", date: "12-10-2026", text: "Refreshed the V3.1 hybrid package for three disabled Defender XDR Custom Detections with reviewed Host mappings and source-rule provenance.", contentTypes: [] },
      { version: "3.1.1", date: "11-10-2026", text: "Added a reviewed Host mapping to the threat-message Custom Detection and recorded accepted Host-mapping assumptions while preserving original host values in alert details.", contentTypes: [] },
      { version: "3.1.0", date: "11-10-2026", text: "Added three disabled Defender XDR Custom Detections with source-rule provenance and V3.1 hybrid packaging support.", contentTypes: [] },
      { version: "3.0.9", date: "15-09-2026", text: "Updated the CiscoASA workbook and analytic rules to incorporate FTD logs alongside ASA logs.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.8", date: "22-08-2026", text: "Added new detection rule for Possible Data Exfilteration", contentTypes: [] },
      { version: "3.0.7", date: "01-09-2025", text: "Updates to the template_CiscoAsaAma.json file to reflect the general availability of the Cisco ASA/FTD via AMA connector", contentTypes: [] },
      { version: "3.0.6", date: "10-07-2025", text: "Preview tag removed from Connector title", contentTypes: [] },
      { version: "3.0.5", date: "25-04-2025", text: "Removed Legacy Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "22-05-2024", text: "Updated connectivity criteria for Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "14-03-2024", text: "Change the connectivity criteria to use the resource graph and not LA data", contentTypes: [] },
      { version: "3.0.2", date: "07-03-2024", text: "New AMA based connector is now in public preview", contentTypes: [] },
      { version: "3.0.1", date: "31-01-2023", text: "Added new Data Connector Cisco ASA/FTD via AMA (Preview) to the solution", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Cisco Duo Security",
    alias: "CiscoDuoSecurity",
    entries: [
      { version: "3.1.2", date: "12-08-2026", text: "Added CCF data connectors for Cisco Duo authentication, activity, and telephony logs. Updated analytics, hunting queries, and the workbook to use the CCF tables. Excluded the deprecated Azure Functions connector from the generated solution package.", contentTypes: ["Hunting Query","Data Connector","Workbook"] },
      { version: "3.1.1", date: "17-02-2026", text: "Bumped solution version to 3.1.1. Updated ARM template apiVersions to meet ARM-TTK \"< 2 years old\" requirements.", contentTypes: [] },
      { version: "3.1.0", date: "03-02-2026", text: "Python runtime compatibility fix (breaking for connector deployments running on Python 3.11). Fixed solution installation via Azure portal by deriving deployment location from selected workspace (prevents empty location).", contentTypes: [] },
      { version: "3.0.4", date: "26-09-2025", text: "Updated support Microsoft to Partner", contentTypes: [] },
      { version: "3.0.3", date: "02-09-2025", text: "Added support for new log endpoints", contentTypes: [] },
      { version: "3.0.2", date: "16-04-2024", text: "Added Deploy to Azure Goverment button for Government portal in Dataconnector", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "16-04-2024", text: "Fixed Parser issue for Parser name and ParentID mismatch", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "30-01-2024", text: "Updated solution to fix parser query", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "08-01-2024", text: "Updated solution to fix Api version of saved searches", contentTypes: [] },
    ],
  },
  {
    name: "Cisco ETD",
    entries: [
      { version: "3.0.1", date: "19-05-2026", text: "Add Cisco ETD CCP Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "11-02-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Cisco Firepower EStreamer",
    entries: [
      { version: "3.0.1", date: "10-07-2024", text: "Deprecating data connectors.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "26-09-2023", text: "Addition of new Cisco Firepower EStreamer AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Cisco ISE",
    entries: [
      { version: "3.2.2", date: "22-10-2026", text: "Added Microsoft Defender XDR Custom Detections and Workbook migration support.", contentTypes: ["Workbook"] },
      { version: "3.0.3", date: "20-05-2025", text: "Updated Parser to parse new fields", contentTypes: ["Parser"] },
      { version: "3.0.2", date: "04-12-2024", text: "Removed Deprecated Data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "23-07-2024", text: "Deprecated data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "11-07-2023", text: "Parser query optimization done", contentTypes: ["Parser"] },
    ],
  },
  {
    name: "Cisco Meraki",
    alias: "CiscoMeraki",
    entries: [
      { version: "3.2.2", date: "20-04-2026", text: "Added Defender XDR Workbook *CiscoMerakiWorkbook.json*.", contentTypes: ["Workbook"] },
      { version: "3.0.6", date: "09-06-2026", text: "Fixed Parser regression where self-reference to the CiscoMeraki restored the correct meraki_CL table reference.", contentTypes: ["Parser"] },
      { version: "3.0.5", date: "22-01-2026", text: "Correct name shown on Data Types to match query used & Updated the Cisco Meraki Custom Connector Default Service End-point.", contentTypes: [] },
      { version: "3.0.4", date: "23-07-2025", text: "Workbook updated with new ThreatIntelIndicators table.", contentTypes: ["Workbook"] },
      { version: "3.0.3", date: "02-12-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "12-08-2024", text: "Deprecating data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "26-07-2023", text: "Updated Workbook template to remove unused variables.", contentTypes: ["Workbook"] },
    ],
  },
  {
    name: "Cisco Meraki Events via REST API",
    entries: [
      { version: "3.2.1", date: "15-09-2026", text: "Fixed Cisco Meraki connector regressions by correcting the Organizations/Organization Networks health check window, routing security events except File Scanned to ASIM Network Session logs, separating File Scanned events into a dedicated custom table, restoring query-string support for API request URLs, preserving additional configuration-change context, and restoring ASIM Network Session DvcAction mapping from the blocked field. Fixed DCR creation errors by replacing unsupported coalesce expressions and matching File Scanned EventCount to the destination string schema. Corrected Network Clients and Air Marshal nested polling to extract the network ID from each parent record without expanding its properties.", contentTypes: [] },
      { version: "3.2.0", date: "28-08-2026", text: "Promoted the updated Cisco Meraki CCF REST API data connector introduced in version 3.1.0 to General Availability (GA).", contentTypes: ["Data Connector"] },
      { version: "3.1.1", date: "24-08-2026", text: "Standardized all CCF Connector data types to use checkpointed t0/t1 time windowing (UnixTimestamp), aligning the newer Organizations, Organization Networks, Network Clients, and Air Marshal Events data types with the existing ASIM log endpoints to prevent duplicate ingestion.", contentTypes: [] },
      { version: "3.1.1", date: "24-08-2026", text: "Updated the polling interval and t0/t1 time window configuration of the CCF Connector data types to fix duplicate ingestion.", contentTypes: [] },
      { version: "3.1.0", date: "06-07-2026", text: "Added four new data types to the CCP Connector: Organizations, Organization Networks, Network Clients, and Wireless Air Marshal Events.", contentTypes: [] },
      { version: "3.0.2", date: "10-01-2025", text: "Transitioned the CCP Connector to General Availability (GA).", contentTypes: [] },
      { version: "3.0.1", date: "30-09-2024", text: "Cisco Meraki via REST API configuration Changes pagination fix", contentTypes: [] },
      { version: "3.0.0", date: "27-12-2023", text: "Initial Solution Release with new addition of CCP Connector", contentTypes: [] },
    ],
  },
  {
    name: "Cisco Secure Cloud Analytics",
    entries: [
      { version: "3.0.2", date: "20-12-2024", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "23-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "13-05-2024", text: "Changes for rebranding from Cisco Stealthwatch to Cisco Secure Cloud Analytics", contentTypes: [] },
    ],
  },
  {
    name: "Cisco Secure Endpoint",
    entries: [
      { version: "3.2.2", date: "28-10-2026", text: "Migrated 11 Analytic Rules to XDR Detections and 1 Workbook to XDR Workbooks.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.2", date: "14-08-2025", text: "Cisco Secure Endpoint CCF Connector moving to GA.", contentTypes: [] },
      { version: "3.0.1", date: "23-06-2025", text: "Adding a new CCF Data Connector - *Cisco Secure Endpoint* and updated the Parser to handle the newly introduced table.", contentTypes: ["Data Connector","Parser"] },
      { version: "3.0.0", date: "28-08-2024", text: "Updated the python runtime version to 3.11.", contentTypes: [] },
    ],
  },
  {
    name: "Cisco SEG",
    alias: "CiscoSEG",
    entries: [
      { version: "3.2.2", date: "28-10-2026", text: "Migrated 11 Analytic Rules to XDR Detections and 1 Workbook to XDR Workbooks.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.5", date: "02-12-2024", text: "Added Missed Column Parser", contentTypes: ["Parser"] },
      { version: "3.0.4", date: "14-11-2024", text: "Removed Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "08-07-2024", text: "Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "03-05-2024", text: "Repackaged for parser issue fix on reinstall", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "30-04-2024", text: "Updated the Data Connector to fix conectivity criteria query", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "28-09-2023", text: "Addition of new CiscoSEG AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Cisco UCS",
    entries: [
      { version: "3.0.1", date: "24-12-2024", text: "Removed Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "30-07-2024", text: "Update the Parser as part of Syslog migration", contentTypes: ["Parser"] },
    ],
  },
  {
    name: "Cisco Umbrella",
    alias: "CiscoUmbrella",
    entries: [
      { version: "3.3.4", date: "25-10-2026", text: "Restored DeployParser parameter and Parser resource deployment condition for the Cisco_Umbrella Parser alongside the ten disabled Defender XDR Custom Detections and one Defender XDR Workbook so Content Hub installation and multi-workspace deployment succeed.", contentTypes: ["Workbook","Parser"] },
      { version: "3.3.3", date: "15-10-2026", text: "Added 10 disabled Defender XDR Custom Detections and 1 Defender XDR Workbook (CiscoUmbrella.json) alongside the existing Sentinel content and updated the solution package to 3.3.3.", contentTypes: ["Workbook"] },
      { version: "3.3.2", date: "04-09-2026", text: "Updated the Cisco Umbrella template to allow an empty S3 bucket prefix or one with or without a trailing slash, allowing customer root directories to work.", contentTypes: [] },
      { version: "3.3.1", date: "26-08-2026", text: "Fixed Cisco Umbrella CCF connection resource naming to include the S3 bucket, region, and prefix, preventing connections for different account prefixes from overwriting each other.", contentTypes: [] },
      { version: "3.3.0", date: "14-08-2026", text: "Updated CCF Data Connector for Cisco Cloud Security log schema version 16: enabled Gzip decompression for all log streams, added DestinationSgtOriginId and FwBlockReason columns to CiscoUmbrellaCloudFirewall, added IsolationProfileId column to CiscoUmbrellaWebTraffic, and added connector instruction notes for optional headers and Cisco-managed/customer-managed Amazon S3 buckets.", contentTypes: ["Data Connector"] },
      { version: "3.2.2", date: "04-08-2026", text: "Fixed broken Deploy to Azure Gov button link in Data Connectors and Playbooks.", contentTypes: ["Data Connector","Playbook"] },
      { version: "3.2.1", date: "27-07-2026", text: "Updated Parser to set EventType for dnslogs, proxylogs, cloudfirewalllogs.", contentTypes: ["Parser"] },
      { version: "3.2.0", date: "01-07-2026", text: "Updated Cisco Umbrella CCF data connector as generally available (isPreview false).", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "22-05-2026", text: "Added new CCF (Codeless Connector) for Cisco Umbrella with 10 new tables (DNS, WebTraffic, CloudFirewall, AdminAudit, DLP, FileEvent, IPS, RemoteAccessVPN, ZeroTrustAccess, ZeroTrustAccessFlow) and updated parser to union new tables. (Public Preview)", contentTypes: ["Parser"] },
      { version: "3.0.10", date: "23-03-2026", text: "Added null-byte sanitization for corrupted state manager timestamps in Data Connector to prevent crashes on corrupted Azure File Share markers. Added null-byte stripping in date formatting to handle corrupted date fields from csv file.", contentTypes: ["Data Connector"] },
      { version: "3.0.9", date: "13-03-2026", text: "Moved csv.field_size_limit to module level so all 12 CSV parsers are covered. Added csv.Error guardrail to prevent a single oversized row from stalling ingestion. Consolidated null-byte stripping into unpack_file() to prevent _csv.Error on embedded NUL characters across all parsers.", contentTypes: ["Parser"] },
      { version: "3.0.8", date: "29-01-2026", text: "The Data connector has been updated to support large fields.", contentTypes: ["Data Connector"] },
      { version: "3.0.7", date: "28-11-2025", text: "The Data connector has been updated to support up to version 14 log versioning for the Cisco log format, and the parser to include all tables.", contentTypes: ["Data Connector","Parser"] },
      { version: "3.0.6", date: "01-09-2025", text: "Added a new data connector, 'CiscoUmbrella_API_FunctionApp_elasticpremium.json'", contentTypes: ["Data Connector"] },
      { version: "3.0.5", date: "21-06-2025", text: "To expand support for Cisco Umbrella data in KQL validation tests and to standardize the naming of analytic rules", contentTypes: ["Analytic Rule"] },
      { version: "3.0.4", date: "15-05-2025", text: "Updating documentation to reflect support for Cisco Umbrella log schema version 11", contentTypes: [] },
      { version: "3.0.3", date: "30-12-2024", text: "Update Playbooks AddIpToDestination, AssignPolicyToIdentity, GetDomainInfo as v1 version of CiscoUmbrella APIs are deprecated and Urls are also changed for this. Cisco Umbrella Enforcement API has not been deprecated. Repackage of solution.", contentTypes: ["Playbook"] },
      { version: "3.0.2", date: "20-09-2024", text: "Update Analytic rules for Entity mapping and missing TTP and Updated the python runtime version to 3.11", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "03-05-2024", text: "Added Deploy to Azure Government button in Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "03-05-2024", text: "Fixed Parser issue for Parser name and ParentID mismatch", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "28-09-2023", text: "Updated Data Connector with step by step guidelines", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Cisco WSA",
    alias: "CiscoWSA",
    entries: [
      { version: "3.2.3", date: "17-04-2026", text: "Added XDR Detections and XDR Workbooks and repackaged Solution for Defender XDR migration", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "19-12-2024", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "24-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "16-08-2023", text: "Optimize the Parser by replacing the legacy code that uses regex with a more efficient algorithm to reduce the time taken to parse data.", contentTypes: ["Parser"] },
    ],
  },
  {
    name: "Citrix ADC",
    entries: [
      { version: "3.0.3", date: "09-12-2024", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "30-07-2024", text: "Update Parser as part of Syslog migration", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "18-08-2023", text: "Modified the Parser with correct watchlist alias", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "14-07-2023", text: "Modified the Data Connector with improved onboarding instructions \\|v 1.0.1", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Citrix Analytics CCF",
    entries: [
      { version: "3.0.0", date: "26-03-2026", text: "Initial release of the Citrix Analytics CCF connector.", contentTypes: [] },
    ],
  },
  {
    name: "Citrix DaaS",
    entries: [
      { version: "3.1.1", date: "02-11-2026", text: "Fixed duplicate ingestion in the Citrix DaaS Audit & Sessions CCF Data Connector by switching Sessions and ConfigLog Operations polling from snapshot GET calls to time-windowed POST $search calls. Existing connections must be disconnected and reconnected to apply the fix.", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "28-08-2026", text: "Promoted the Citrix DaaS Audit & Sessions CCF Data Connector to general availability.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "14-08-2026", text: "Updated authentication configuration for the Citrix DaaS Audit & Sessions CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "23-07-2026", text: "Initial release of the Citrix DaaS solution with the Citrix DaaS Audit & Sessions CCF Data Connector.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Citrix Web App Firewall",
    entries: [
      { version: "3.0.2", date: "29-11-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "10-07-2024", text: "Deprecating data connectors.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "08-09-2023", text: "Addition of new Citrix Web App Firewall AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Claroty",
    entries: [
      { version: "3.2.2", date: "28-10-2026", text: "Added Defender XDR Custom Detection Analytic Rules and migrated Workbooks to Defender XDR.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.5", date: "05-05-2026", text: "Updated analytical rule and Hunting Queries.", contentTypes: ["Analytic Rule","Hunting Query"] },
      { version: "3.0.4", date: "03-04-2026", text: "Fixed typo error in analytical rule", contentTypes: ["Analytic Rule"] },
      { version: "3.0.3", date: "18-11-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "10-07-2024", text: "Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "11-09-2023", text: "Addition of new Claroty AMA Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "27-07-2023", text: "Corrected the links in the solution.", contentTypes: [] },
    ],
  },
  {
    name: "Claroty xDome",
    entries: [
      { version: "3.0.0", date: "16-04-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Claroty xDome CCF",
    entries: [
      { version: "3.0.0", date: "17-12-2026", text: "Initial submission of the Claroty xDome CCF solution, including connector definition, DCR and polling configuration, seven destination tables, parsers, workbook, analytic rules, hunting queries, sample data, and package artifacts for deployment.", contentTypes: ["Analytic Rule","Hunting Query","Workbook","Parser"] },
    ],
  },
  {
    name: "Cloud Identity Threat Protection Essentials",
    entries: [
      { version: "3.2.2", date: "25-10-2026", text: "Added Defender XDR custom detections and migrated solution package to V3.1 format.", contentTypes: [] },
      { version: "3.0.3", date: "28-02-2024", text: "Removed usage of BlastRadius from Hunting Queries", contentTypes: ["Hunting Query"] },
      { version: "3.0.2", date: "09-02-2024", text: "Tagged for dependent solutions for deployment", contentTypes: [] },
      { version: "3.0.1", date: "16-01-2024", text: "Sub-techniques added for Analytical Rules", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "07-11-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID.", contentTypes: [] },
    ],
  },
  {
    name: "Cloud Service Threat Protection Essentials",
    entries: [
      { version: "3.0.0", date: "09-02-2024", text: "Tagged for dependent solutions for deployment", contentTypes: [] },
    ],
  },
  {
    name: "Cloudflare",
    entries: [
      { version: "3.0.3", date: "13-08-2026", text: "Added source storage subscription and resource group details to the data connector request for authorization validation.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "05-09-2024", text: "Updated the python runtime version to 3.11", contentTypes: [] },
      { version: "3.0.1", date: "01-08-2023", text: "Updated logic in Data Connector to handle broken events.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "24-07-2023", text: "Updated logic in Hunting Query (Cloudflare - Client errors,Cloudflare - Server errors)", contentTypes: ["Hunting Query"] },
    ],
  },
  {
    name: "Cloudflare CCF",
    entries: [
      { version: "3.0.4", date: "17-08-2026", text: "Added source storage subscription and resource group details to the data connector request for authorization validation.", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "11-05-2026", text: "Modified workbook file and fixed workbook metadata to reference Cloudflare parser and CCF connector; added deployment prerequisites note to connector description", contentTypes: ["Workbook","Parser"] },
      { version: "3.0.2", date: "22-04-2026", text: "Fixed DCR transformKql for Type field and corrected invalid field data types", contentTypes: [] },
      { version: "3.0.1", date: "08-12-2025", text: "Fixed invalid GUIDs, updated analytic rules, aligned URL entity mappings with legacy Cloudflare solution", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "02-10-2025", text: "Includes all CCF connector definitions and configurations.", contentTypes: [] },
    ],
  },
  {
    name: "Cofense Intelligence",
    alias: "CofenseIntelligence",
    entries: [
      { version: "3.0.0", date: "10-12-2022", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Cofense Triage",
    alias: "CofenseTriage",
    entries: [
      { version: "3.0.0", date: "20-06-2024", text: "Updated Data Connector to retry failed indicators.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Cognyte Luminar",
    alias: "CognyteLuminar",
    entries: [
      { version: "3.2.2", date: "25-11-2026", text: "Moved ingestion from the retired Microsoft Graph tiIndicators API to the Microsoft Sentinel STIX objects upload API (ThreatIntelIndicators / ThreatIntelObjects). Native STIX 2.1 pass-through for the iocs and cyberfeeds collections, including threat actors, identities and relationships; Cyber Feeds indicators enriched from Luminar reports. Expired indicators are no longer uploaded. Per-collection checkpoints saved after each uploaded batch, with a 25-minute run budget per execution. New settings: WorkspaceID, LuminarBaseURL, LuminarCollections, DefaultIndicatorValidityDays, DefaultConfidence, TLPLevel. The Entra app now needs the Microsoft Sentinel Contributor role on the workspace instead of a Graph permission. Leaked records are no longer converted into indicators.", contentTypes: [] },
      { version: "3.0.2", date: "15-04-2025", text: "Added Cognyte Luminar Taxii Server", contentTypes: [] },
      { version: "3.0.1", date: "07-08-2024", text: "Updated the python runtime version to 3.11", contentTypes: [] },
      { version: "3.0.0", date: "15-09-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Cohesity Security",
    alias: "CohesitySecurity",
    entries: [
      { version: "3.1.2", date: "21-10-2024", text: "Corrected Param for JobId for recovery API", contentTypes: [] },
      { version: "3.1.1", date: "10-10-2024", text: "Updating Solution with fix for Restore Playbook", contentTypes: ["Playbook"] },
      { version: "3.1.0", date: "19-07-2024", text: "added missing helioID using anomaly strength", contentTypes: [] },
      { version: "3.0.0", date: "29-06-2023", text: "Updating Azure Function to Azure Functions in Data Connector Description", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Common Event Format",
    entries: [
      { version: "3.2.2", date: "04-11-2026", text: "Added Defender XDR Workbook (CEFOverviewWorkbook.json).", contentTypes: ["Workbook"] },
      { version: "3.0.6", date: "20-08-2025", text: "The main template solution has been updated by changing arrays to fields for datatypes, graphqueries and samplequeries.", contentTypes: [] },
      { version: "3.0.5", date: "08-07-2025", text: "Modifying the availability status.", contentTypes: [] },
      { version: "3.0.4", date: "24-06-2025", text: "Updated Connector kind of Legacy CEF Data Connector so that the queries will be reflected.", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "18-06-2025", text: "Updated Connectivity Criteria for Legacy CEF Data Connector to add Device Vendors", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "30-04-2025", text: "Updated Connectivity Criteria for CEFAMA Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "04-07-2024", text: "CEFOverview workbook added", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "22-05-2024", text: "Updated connectivity criteria for Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Commvault Security IQ",
    entries: [
      { version: "3.0.8", date: "05-10-2026", text: "Enhanced Commvault Security IQ (via Codeless Connector Framework) data connector with configurable Ingestion Mode options: Incremental (Time Window) and All Active Threat Indicator Anomalies (No Time Window), and transitioned connector to General Availability. Fixed the CCF poller to send fromTime and toTime as query string parameters in Incremental (Time Window) mode.", contentTypes: ["Data Connector"] },
      { version: "3.0.7", date: "27-08-2026", text: "Fixed the CCF poller's Unix timestamp formatting for the fromTime and toTime query parameters.", contentTypes: [] },
      { version: "3.0.6", date: "04-08-2026", text: "Updated the CCF connector and solution documentation.", contentTypes: [] },
      { version: "3.0.5", date: "27-07-2026", text: "Added Commvault Security IQ (via Codeless Connector Framework) data connector, introduced CommvaultAlertsCCF_CL custom table and Data Collection Rule (DCR), updated analytics rule to detect client anomalies using AnomalyType, enhanced connector UI with sample queries and configuration guidance, and updated solution documentation for CCF-based deployment.", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "05-03-2025", text: "Migrate to new data ingestion model via DCR & DCE setup", contentTypes: [] },
      { version: "3.0.3", date: "12-09-2025", text: "Enhanced Data connector with configurable event collection and streamlined deployment", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "28-03-2024", text: "Update Playbook - Bug fix in disabling data aging", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "28-03-2024", text: "Adding Data Connector for Commvault Sentinel Integration", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "21-08-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Conditional Access Emergency Access Safeguard",
    alias: "ConditionalAccessEmergencyAccessSafeguard",
    entries: [
      { version: "3.0.0", date: "19-11-2026", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Continuous Diagnostics & Mitigation",
    alias: "ContinuousDiagnostics&Mitigation",
    entries: [
      { version: "3.2.2", date: "25-10-2026", text: "Added Defender XDR Custom Detection and Defender Workbook for Continuous Diagnostics & Mitigation (CDM)", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "29-09-2025", text: "Updated the broken metrics in the workbook", contentTypes: ["Workbook"] },
      { version: "3.0.1", date: "29-01-2024", text: "Updated the solution to fix Analytic Rules deployment issue", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "09-11-2023", text: "Changes for rebranding from Azure Active Directory Identity Protection to Microsoft Entra ID Protection", contentTypes: [] },
    ],
  },
  {
    name: "Contra Force",
    alias: "ContraForce",
    entries: [
      { version: "3.0.0", date: "07-08-2026", text: "Initial solution release: ContraForce Events CCF data connector and three Analytic rules (privileged access change, machine credential activity, destructive workspace action).", contentTypes: ["Analytic Rule","Data Connector"] },
    ],
  },
  {
    name: "Contrast ADR",
    alias: "ContrastADR",
    entries: [
      { version: "3.1.1", date: "06-05-2026", text: "Change in schema fields for CCF connector.", contentTypes: [] },
      { version: "3.1.0", date: "27-03-2026", text: "Adding support for Contrast ADR CCF Connector and change in relevant components.", contentTypes: [] },
      { version: "3.0.1", date: "11-11-2025", text: "Updated Workbook and parsing logic in both supported Parsers to improve accuracy and compatibility.", contentTypes: ["Workbook","Parser"] },
      { version: "3.0.0", date: "22-02-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Contrast Protect",
    entries: [
      { version: "3.0.1", date: "11-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "07-09-2023", text: "Addition of new Contrast Protect AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Corelight",
    entries: [
      { version: "3.3.2", date: "05-11-2026", text: "Renamed \"Shadow AI Detection\" to \"AI Detection & Response\", updated Parsers (yara_corelight, conn_agg), Data Connector DCE/DCR schemas and Corelight Data Insights Workbook (conn_agg support)", contentTypes: ["Data Connector","Workbook","Parser"] },
      { version: "3.3.1", date: "24-09-2026", text: "Added new Parsers (ML results, network performance, YARA) and Watchlists, updated Data Connector DCE/DCR resources, and enhanced Corelight Data Insights Workbook with anomaly, ML and shadow AI (GenAI) insights", contentTypes: ["Data Connector","Workbook","Parser"] },
      { version: "3.3.0", date: "18-08-2026", text: "Updated Data Connector page for DCE/DCR based ingestion, added new Parsers, and updated Workbooks and Analytic Rules queries for the new table schema and field names", contentTypes: ["Analytic Rule","Data Connector","Workbook","Parser"] },
      { version: "3.2.5", date: "04-06-2026", text: "Restructuring dashboards and adding asset classification tab in data explorer", contentTypes: [] },
      { version: "3.2.4", date: "19-03-2026", text: "Added 'Show Aggregation' filters in Corelight Data Explorer Workbook.", contentTypes: ["Workbook"] },
      { version: "3.2.3", date: "27-01-2026", text: "Added Corelight AWS VPC Flow dashboard.", contentTypes: [] },
      { version: "3.2.2", date: "01-12-2025", text: "Added Corelight Aggregation Parsers.", contentTypes: ["Parser"] },
      { version: "3.2.1", date: "30-10-2025", text: "Added corelight_first_seen and corelight_anomaly Parsers.", contentTypes: ["Parser"] },
      { version: "3.2.0", date: "05-03-2025", text: "Added new Parsers, Workbooks and Watchlists.", contentTypes: ["Workbook","Parser"] },
      { version: "3.1.0", date: "27-09-2024", text: "Updated Parsers and added new tabs in Workbook.", contentTypes: ["Workbook","Parser"] },
      { version: "3.0.2", date: "31-01-2024", text: "Updated Parser Corelight", contentTypes: ["Parser"] },
      { version: "3.0.2", date: "31-01-2024", text: "Updated tactics of Hunting Query Corelight - Repetitive DNS Failures", contentTypes: ["Hunting Query"] },
      { version: "3.0.1", date: "16-11-2023", text: "Updated package mainTemplate variables", contentTypes: [] },
      { version: "3.0.0", date: "20-09-2023", text: "Changed backend format to use separate tables with parsed values", contentTypes: [] },
      { version: "2.0.0", date: "10-06-2022", text: "Updated Workbooks", contentTypes: ["Workbook"] },
      { version: "1.1.0", date: "22-10-2021", text: "Packaging updates", contentTypes: [] },
      { version: "1.0.2", date: "22-04-2021", text: "Updated instructions, rules, LA config", contentTypes: [] },
      { version: "1.0.1", date: "09-04-2021", text: "Updated Analytic Rule", contentTypes: ["Analytic Rule"] },
      { version: "1.0.0", date: "01-04-2021", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Cribl",
    entries: [
      { version: "3.0.1", date: "08-08-2025", text: "Corrected Query in Parsers to display correct columns.", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "19-08-2024", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "CrowdStrike Falcon Endpoint Protection",
    entries: [
      { version: "3.5.0", date: "15-12-2026", text: "Added new CCF connector CrowdStrike Managed AWS-S3 Falcon Data Replicator and parser. Deprecated label for the previous CrowdStrike Falcon Data Replicator (CrowdStrike Managed AWS-S3) connector.", contentTypes: ["Parser"] },
      { version: "3.4.4", date: "21-10-2026", text: "Added Microsoft Defender XDR custom detections and an XDR workbook migrated from the solution's Microsoft Sentinel analytic rules and workbook", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.4.3", date: "06-10-2026", text: "Updated the CrowdStrike API connector DCR naming and configuration, and added upgrade guidance for V2 tables.", contentTypes: [] },
      { version: "3.4.2", date: "25-09-2026", text: "Added the CrowdStrike API parser to the solution package", contentTypes: ["Parser"] },
      { version: "3.4.1", date: "25-08-2026", text: "Fixed the broken Deploy to Azure Gov badge image across Data Connector and Playbook docs", contentTypes: ["Data Connector","Playbook"] },
      { version: "3.4.0", date: "13-08-2026", text: "Updated Crowdstrike API connector by adding V2 tables and a new parser", contentTypes: ["Parser"] },
      { version: "3.3.9", date: "24-07-2026", text: "Updated titles for both CrowdStrike Falcon Data Replicator connectors", contentTypes: [] },
      { version: "3.3.8", date: "24-07-2026", text: "Updated CrowdStrike API Data Connector polling to use updated time instead of created time", contentTypes: ["Data Connector"] },
      { version: "3.3.7", date: "13-07-2026", text: "Updated CrowdStrike API Data Connector UI labels", contentTypes: ["Data Connector"] },
      { version: "3.3.6", date: "28-05-2026", text: "Added support of multiple domains to Crowdstrike API Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.3.5", date: "20-05-2026", text: "Updated Analytic Rules (v1.0.5): improved descriptions, added MITRE ATT&CK tactics, and optimized KQL queries. Updated Workbook to remove hardcoded resource IDs. Added non-analytics tier queries to *CrowdStrike Falcon Data Replicator (AWS S3)* Data Connector to support Basic/Auxiliary plan tables (Usage-based fallback, 14h window).", contentTypes: ["Analytic Rule","Data Connector","Workbook"] },
      { version: "3.3.4", date: "30-04-2026", text: "remove deprecated tag. CrowdStrike Falcon Data Replicator (CrowdStrike Managed AWS-S3) is not deprecated", contentTypes: [] },
      { version: "3.3.3", date: "13-04-2026", text: "Deprecate CrowdStrike Falcon Data Replicator (CrowdStrike Managed AWS-S3) (using Azure Function)", contentTypes: [] },
      { version: "3.3.2", date: "16-03-2026", text: "Update *CrowdStrike API Data Connector* to GA with adding rate limits to inner steps for Alerts and Detections data types", contentTypes: ["Data Connector"] },
      { version: "3.3.1", date: "05-03-2026", text: "Update *CrowdStrike API Data Connector* to fix Alerts and Detections data types", contentTypes: ["Data Connector"] },
      { version: "3.3.0", date: "26-01-2026", text: "Refresh *CrowdStrike API Data Connector* with Cases data type and multiple improvements", contentTypes: ["Data Connector"] },
      { version: "3.2.0", date: "07-01-2026", text: "Updated *CrowdStrike Falcon Adversary Data Connector* Change table name to be \"ThreatIntelIndicators\" instead of \"ThreatIntelligenceIndicator\"", contentTypes: ["Data Connector"] },
      { version: "3.1.9", date: "17-12-2025", text: "Updated *CrowdStrike API Data Connector* Enhance API configuration instructions with link", contentTypes: ["Data Connector"] },
      { version: "3.1.8", date: "08-12-2025", text: "Updated *CrowdStrike API Data Connector* to fix rate limit exceptions by introducing retry logic.", contentTypes: ["Data Connector"] },
      { version: "3.1.7", date: "12-11-2025", text: "Updated *CrowdStrike API Data Connector* to fix rate limit exceptions", contentTypes: ["Data Connector"] },
      { version: "3.1.6", date: "23-10-2025", text: "Updated *CrowdStrike API Data Connector* to fix deprecated detections API issues", contentTypes: ["Data Connector"] },
      { version: "3.1.5", date: "22-08-2025", text: "Updated *CrowdStrike API Data Connector* to fix duplicate logs issues", contentTypes: ["Data Connector"] },
      { version: "3.1.4", date: "04-07-2025", text: "Added new CCF Connector to the Solution *CrowdStrike API Data Connector*.", contentTypes: ["Data Connector"] },
      { version: "3.1.4", date: "04-07-2025", text: "Removed *Crowdstrike Falcon Data Replicator* - Function App Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.1.4", date: "04-07-2025", text: "Updated Connectors description.", contentTypes: [] },
      { version: "3.1.3", date: "24-06-2025", text: "Removed \"DEPRECATED\" label from the *Crowdstrike Falcon Data Replicator V2* - Data connector.", contentTypes: ["Data Connector"] },
      { version: "3.1.3", date: "24-06-2025", text: "Updated Solution description.", contentTypes: [] },
      { version: "3.1.2", date: "03-06-2025", text: "Crowdstrike Falcon S3 CCF connector moving to GA.", contentTypes: [] },
      { version: "3.1.1", date: "08-05-2025", text: "Added preview tag to CCP Connector.", contentTypes: [] },
      { version: "3.1.0", date: "11-03-2025", text: "Added new CCP Data Connector to the Solution.", contentTypes: ["Data Connector"] },
      { version: "3.0.10", date: "15-01-2025", text: "Resolve Workbook data type dependency issue.", contentTypes: ["Workbook"] },
      { version: "3.0.9", date: "12-11-2024", text: "Removed deprecated Data Connectors.", contentTypes: ["Data Connector"] },
      { version: "3.0.8", date: "10-07-2024", text: "Deprecated Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.7", date: "20-06-2024", text: "Shortlinks updated for Data Connector CrowdStrike Falcon Indicators of Compromise.", contentTypes: ["Data Connector"] },
      { version: "3.0.6", date: "06-06-2024", text: "Renamed Data Connector *CrowdStrike Falcon Indicators of Compromise* to *CrowdStrike Falcon Adversary Intelligence*.", contentTypes: ["Data Connector"] },
      { version: "3.0.5", date: "30-05-2024", text: "Added new Function App Data Connector CrowdStrike Falcon Indicators of Compromise.", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "03-05-2024", text: "Fixed Parser issue for Parser name and ParentID mismatch.", contentTypes: ["Parser"] },
      { version: "3.0.3", date: "10-04-2024", text: "Added Azure Deploy button for government portal deployments.", contentTypes: [] },
      { version: "3.0.2", date: "14-02-2024", text: "Addition of new CrowdStrike Falcon Endpoint Protection AMA Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "31-01-2024", text: "Data Connector[Crowdstrike Falcon Data Replicator V2] globally available.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "28-07-2023", text: "New Data Connector added.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "CTERA",
    entries: [
      { version: "3.0.1", date: "05-12-2024", text: "Update on existing Hunting Queries and new Analytic Rules", contentTypes: ["Analytic Rule","Hunting Query"] },
      { version: "3.0.0", date: "21-10-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "CTM360",
    entries: [
      { version: "3.0.2", date: "03-09-2024", text: "Updated the python runtime version to 3.11", contentTypes: [] },
      { version: "3.0.1", date: "09-02-2024", text: "Corrected Lookback duration format for all Analytical Rules", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "14-12-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Custom Logs AMA",
    alias: "CustomLogsAma",
    entries: [
      { version: "3.0.0", date: "08-08-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "CyberArk Audit",
    alias: "CyberArkAudit",
    entries: [
      { version: "3.2.3", date: "08-12-2026", text: "Added 3 Defender XDR Detections migrated from Analytic Rules and updated solution to V3.1 package format.", contentTypes: ["Analytic Rule"] },
      { version: "3.2.2", date: "10-11-2026", text: "CCF connector: add Feature Adoption usage reporting with a *Disable usage reporting* opt-out; remove legacy x-cybr-telemetry header", contentTypes: [] },
      { version: "3.2.1", date: "02-09-2026", text: "Security Patch: Remove logResponseContent attribute from Polling Config", contentTypes: [] },
      { version: "3.2.0", date: "06-07-2026", text: "Rebrand to Idira and remove deprecated Azure Functions Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.1.1", date: "16-04-2026", text: "Update Azure Function based connector to Python 3.12", contentTypes: [] },
      { version: "3.1.0", date: "13-03-2026", text: "New Data Connector based on CCF.", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "13-03-2026", text: "added missing migration instructions and disclaimers.", contentTypes: [] },
      { version: "3.0.2", date: "16-10-2025", text: "Add Analytics Rules.", contentTypes: [] },
      { version: "3.0.1", date: "29-04-2024", text: "Configuration procedure update.", contentTypes: [] },
      { version: "3.0.0", date: "03-04-2024", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "CyberArk Enterprise Password Vault (EPV) Events",
    entries: [
      { version: "3.0.3", date: "29-11-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "11-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "06-03-2024", text: "Internal terminology changes", contentTypes: [] },
      { version: "3.0.0", date: "21-09-2023", text: "Addition of new CyberArk Enterprise Password Vault (EPV) Events AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "CyberArk EPM",
    alias: "CyberArkEPM",
    entries: [
      { version: "3.2.1", date: "10-11-2026", text: "CCF connector: add Feature Adoption usage reporting with a *Disable usage reporting* opt-out; remove legacy x-cybr-telemetry header", contentTypes: [] },
      { version: "3.2.0", date: "23-09-2026", text: "Add CCF implementation data connector and rebrand to Idira", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "19-05-2026", text: "Update reporting mechanism to use DCR. Switch to Oauth login for EPM", contentTypes: [] },
      { version: "3.0.1", date: "28-04-2025", text: "Updated deployment instructions to use Python 3.10 version", contentTypes: [] },
      { version: "3.0.0", date: "27-07-2023", text: "Updated solution to fix deployment validations", contentTypes: [] },
    ],
  },
  {
    name: "Cybereinforce",
    entries: [
      { version: "3.2.0", date: "22-12-2026", text: "Added AI Security (AgenticSecurity) analytics rules so SOC teams get Microsoft Sentinel incidents from Cybereinforce AI Security: External AI attack, Internal AI misuse (both with per-detection severity and MITRE ATT&CK mapping via alert details override), Device isolated, Device isolation failed, and Automatic response paused. Same data connector and CybereinforceCTE_CL table - no new ingestion path. Connector description and sample queries updated to cover AI Security.", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "26-11-2026", text: "Added the Cybereinforce data connector (Codeless Connector Framework, RestApiPoller): Microsoft Sentinel collects events from all Cybereinforce products (Browser, Email Security, Host Enforcement, Brand Protection, platform audit) every 5 minutes with only a Cybereinforce MicrosoftToken. New Product column on CybereinforceCTE_CL. Replaces the scheduled Logic App connector (Logic Apps already deployed keep working).", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "14-08-2026", text: "Corrected solution package structure (content package registration), registered custom table schema for KQL validation, added MITRE ATT&CK tactics and techniques to the 11 attack-detection rules (the remaining 7 rules are operational/capacity alerts - license expiry, device/rule quota, enrollment on-hold - with no corresponding adversary technique, so left unmapped by design), added workbook preview images and logo.", contentTypes: ["Workbook"] },
    ],
  },
  {
    name: "Cybersecurity Maturity Model Certification(CMMC)2.0",
    alias: "CybersecurityMaturityModelCertification(CMMC)2.0",
    entries: [
      { version: "3.2.2", date: "28-10-2026", text: "Added 2 Defender XDR Custom Detections and 1 Defender XDR Workbook (CybersecurityMaturityModelCertification_CMMCV2). Updated Analytic Rules metadata and entity mappings.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.1.1", date: "13-01-2026", text: "Updated non-functional links from Workbook.", contentTypes: ["Workbook"] },
      { version: "3.1.0", date: "09-09-2025", text: "Removed the network map from the Workbook", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "29-01-2024", text: "Updated the solution to fix Analytic Rules deployment issue", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "Cybersixgill Actionable Alerts",
    alias: "Cybersixgill-Actionable-Alerts",
    entries: [
      { version: "3.1.0", date: "21-12-2026", text: "Added Codeless Connector Framework (CCF) data connector and a unified CyberSixgill_Alerts parser that combines the legacy Azure Function table (CyberSixgill_Alerts_CL) and the CCF table (CyberSixgillAlertsV2_CL); updated Hunting Query and Workbooks to use the parser. Added the required TimeGenerated column description.", contentTypes: ["Hunting Query","Data Connector","Workbook","Parser"] },
      { version: "3.0.1", date: "02-09-2024", text: "Updated the python runtime version to 3.11", contentTypes: [] },
      { version: "3.0.0", date: "20-02-2024", text: "Replaced Hyperlinks with Shortlinks (aka.ms) in Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Cyble Vision",
    entries: [
      { version: "3.0.5", date: "04-12-2026", text: "Add optional region, industry, and country filters to the IOC Connector.", contentTypes: [] },
      { version: "3.0.5", date: "04-12-2026", text: "Add a multi-select Services setting and use the selected services to filter ingested alerts in Alerts Connector.", contentTypes: [] },
      { version: "3.0.4", date: "16-11-2026", text: "Added new CCF Data Connector- Cyble Vision IOC.", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "16-11-2026", text: "Added new Analytic Rules for IOC to raise incidents.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.4", date: "16-11-2026", text: "Added querywindow parameter.", contentTypes: [] },
      { version: "3.0.3", date: "12-01-2026", text: "Updated API endpoint for CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "12-01-2026", text: "Minor descriptive changes to Analytic Rule and Playbook.Updated Playbook API Body.", contentTypes: ["Analytic Rule","Playbook"] },
      { version: "3.0.2", date: "14-12-2025", text: "Added new CCF data connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "14-12-2025", text: "Added new Parsers to Parse data message of each service.", contentTypes: ["Parser"] },
      { version: "3.0.2", date: "14-12-2025", text: "Added Analytic Rules to generate incidents based on Services.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "10-06-2025", text: "*Cyble-ThreatIntelligence-Ingest* Playbook, including fixes for de-duplication of IoCs, optimized KQL query load, and pagination support.", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "20-05-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Cyborg Security HUNTER",
    entries: [
      { version: "3.0.1", date: "02-12-2026", text: "Corrected invalid tactic name CommandandControl to CommandAndControl in two Hunting Queries; updated the dead sign-up and Environment links in the Data Connector and removed its broken screenshot", contentTypes: ["Hunting Query","Data Connector"] },
      { version: "3.0.0", date: "22-11-2023", text: "Initial Submission", contentTypes: [] },
    ],
  },
  {
    name: "Cyera DSPM",
    alias: "CyeraDSPM",
    entries: [
      { version: "3.0.0", date: "05-03-2026", text: "Initial Creation of CCF Data Connector. Updated polling frequency to reduce duplicates, modified ASIM schema for the CyeraAssets_MS_CL table, and simplified deployment with API keys added via the Data Connector.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Cyfirma Attack Surface",
    entries: [
      { version: "3.0.3", date: "04-09-2025", text: "Bugs fixes to CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "24-07-2025", text: "Minor changes and New analytics rules added to CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "17-06-2025", text: "Minor changes to CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "14-04-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Cyfirma Brand Intelligence",
    entries: [
      { version: "3.0.3", date: "04-09-2025", text: "Bugs fixes to CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "24-07-2025", text: "Minor changes and New analytics rules added to CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "17-06-2025", text: "Minor changes to CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "14-04-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Cyfirma Compromised Accounts",
    entries: [
      { version: "3.0.2", date: "04-09-2025", text: "Bugs fixes to CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "24-07-2025", text: "Minor changes and New analytics rules added to CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "17-06-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Cyfirma Cyber Intelligence",
    entries: [
      { version: "3.0.2", date: "04-09-2025", text: "Bugs fixes to CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "24-07-2025", text: "Minor changes and New analytics rules added to CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "17-06-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Cyfirma Digital Risk",
    entries: [
      { version: "3.0.3", date: "04-09-2025", text: "Bugs fixes to CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "24-07-2025", text: "Minor changes and New analytics rules added to CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "17-06-2025", text: "Minor changes to CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "14-04-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Cyfirma Vulnerabilities Intel",
    entries: [
      { version: "3.0.2", date: "04-09-2025", text: "Bugs fixes to CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "24-07-2025", text: "Minor changes and New analytics rules added to CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "17-06-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Cyjax",
    entries: [
      { version: "3.0.0", date: "02-03-2026", text: "Initial Solution for Cyjax Data Connector, playbooks and Workbook", contentTypes: ["Data Connector","Playbook","Workbook"] },
    ],
  },
  {
    name: "Cylus",
    entries: [
      { version: "3.1.0", date: "29-11-2026", text: "Migrated the CylusOne CEF data connector to AMA, added the CylusOne (via Codeless Connector Framework) data connector, and updated the CylusOneAlerts parser (fixed column names, added AffectedAssets).", contentTypes: ["Data Connector","Parser"] },
      { version: "3.0.0", date: "06-11-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Cynerio",
    entries: [
      { version: "3.0.0", date: "11-07-2023", text: "New analytic rules and workbook", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "2.0.0", date: "29-03-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Cyolo",
    entries: [
      { version: "3.0.0", date: "09-11-2026", text: "Initial release of the Cyolo CCF solution, with two CCF data connectors: Cyolo Activity (CyoloActivity_CL) and Cyolo Audit (CyoloAudit_CL). Each includes a connector definition, DCR, polling configuration, and custom table.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Cyren Threat Intelligence",
    alias: "CyrenThreatIntelligence",
    entries: [
      { version: "3.0.5", date: "29-05-2026", text: "DCR transform fix: ip_s is now populated only for IP-type indicators (type == \"ip\"). Malware URL indicators previously stored their UUID identifier in ip_s; that column is now empty for URL rows, which keeps the malicious URL in url_s and prevents non-IP values from appearing in IP queries.", contentTypes: [] },
      { version: "3.0.4", date: "12-03-2026", text: "Optional tokens: Made both JWT tokens (IP Reputation and Malware URL) optional with conditional deployment. Customers can now install either feed or both based on their subscription — connectors are only deployed for tokens that are provided. Added helper text to UI indicating tokens are optional. Updated labels to \"(Optional)\" and placeholder to \"Leave empty if not purchased\".", contentTypes: [] },
      { version: "3.0.3", date: "13-02-2026", text: "Duplicate ingestion fix: Increased count from 100→1000 to fetch all indicators in a single page (Cyren IP Reputation feed contains ~800 indicators, Malware URLs ~200). Increased queryWindowInMin from 15→360 minutes (6 hours) since threat intelligence feeds are relatively static. These two changes eliminate the primary cause of duplicate data ingestion — repeated multi-page fetches of the same indicator set on short polling intervals. See PR #13603 for prior paging-type fix context.", contentTypes: [] },
      { version: "3.0.2", date: "11-02-2026", text: "Fixed CCF paging duplication bug: Changed from Offset paging to PersistentToken paging to prevent duplicate data ingestion when Cyren API startOffset exceeds initial offset. Added DCR transform filter for time-based deduplication.", contentTypes: [] },
      { version: "3.0.1", date: "27-01-2026", text: "Cost optimization: Changed from offset-based paging to time-based filtering (startTime/endTime) to prevent historical data re-ingestion. Updated queryWindowInMin to 120 minutes per MS reviewer recommendation.", contentTypes: [] },
      { version: "3.0.0", date: "16-11-2025", text: "Initial Cyren Threat Intelligence CCF solution package, including all connector and ARM templates.", contentTypes: [] },
    ],
  },
  {
    name: "Cyren-Crowd Strike-Threat Intelligence",
    alias: "Cyren-CrowdStrike-ThreatIntelligence",
    entries: [
      { version: "3.0.0", date: "25-03-2026", text: "Initial release — Cyren CCF feed polling with NDJSON parsing, CrowdStrike Falcon Custom IOC push via /iocs/entities/indicators/v1 endpoint with OAuth2 Bearer token, PersistentToken pagination, 6-hour recurrence, cost safety parameters enforced. Hidden Sentinel tags applied for Content Hub visibility.", contentTypes: [] },
    ],
  },
  {
    name: "Cyren-Defender-Threat Intelligence",
    alias: "Cyren-Defender-ThreatIntelligence",
    entries: [
      { version: "3.0.0", date: "28-04-2026", text: "Initial release. Logic App workflow with NDJSON payload parsing (payload.identifier, payload.detection), managed identity authentication for Sentinel createIndicator API, null identifier guard, confidence mapping from Cyren risk score.", contentTypes: [] },
    ],
  },
  {
    name: "Cyren-Sentinel One-Threat Intelligence",
    alias: "Cyren-SentinelOne-ThreatIntelligence",
    entries: [
      { version: "3.0.1", date: "06-04-2026", text: "Fix ARM deployment failure from Content Hub — inner Logic App template was evaluating workspaceResourceId incorrectly at deployment scope, causing InvalidTemplate error at position 61. Fixed by referencing variables('workspace-name') (which equals parameters('workspace')) consistent with the outer ARM evaluation scope.", contentTypes: [] },
      { version: "3.0.0", date: "20-03-2026", text: "Initial release — Cyren CCF feed polling with NDJSON parsing, SentinelOne IOC push via Threat Intelligence API, PersistentToken pagination, 6-hour recurrence, cost safety parameters enforced.", contentTypes: [] },
    ],
  },
  {
    name: "Cyware",
    entries: [
      { version: "3.0.0", date: "06-03-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "D3Smart SOAR",
    alias: "D3SmartSOAR",
    entries: [
      { version: "3.3.0", date: "13-04-2026", text: "Added analytics rule for High and Critical severity incident detection.", contentTypes: [] },
      { version: "3.2.0", date: "01-04-2026", text: "Changed to Solution Template plan type. Updated offer ID to azure-sentinel-solution-d3smartsoar.", contentTypes: [] },
      { version: "3.1.0", date: "26-03-2026", text: "Fixed pagination using CountBasedPaging with nested JSON path paging ($.CommandParams.PageIndex). Updated publisher ID to match Partner Center registration. Updated branding to Microsoft Sentinel.", contentTypes: [] },
      { version: "3.0.0", date: "27-02-2026", text: "Initial release of D3 Smart SOAR data connector. Polls incidents every 5 minutes into D3SOARIncidents_CL with IncidentRawData and EventRawData dynamic fields via PollFromSentinel parameter.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Darktrace",
    entries: [
      { version: "3.4.0", date: "14-12-2026", text: "Renamed existing Darktrace ActiveAI Security Platform Connector to Darktrace Threat Visualizer Connector and updated the workbook to match.", contentTypes: ["Workbook"] },
      { version: "3.3.0", date: "02-12-2026", text: "Added new custom tables for Darktrace Platform Portal Detections, Audit Events and System Health Alerts.", contentTypes: [] },
      { version: "3.2.2", date: "25-11-2026", text: "Repackaged the Darktrace solution with V3.1 packaging at the minimum qualification-supported release version. Preserved SecureAI PartnerRiskEvents routing and ResourceId, ResourceType, and ResourceName to TargetResource field mappings, along with existing connectors, analytic rules, and workbooks.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.2.0", date: "12-11-2026", text: "Added the Darktrace Platform Portal Data Connector to push events to the Microsoft-managed PartnerRiskEvents shared table without custom table deployment. The DCR preserves the input contract and renames ResourceId, ResourceType, and ResourceName to TargetResourceId, TargetResourceType, and TargetResourceName; shared-table queries filter Darktrace events.", contentTypes: ["Data Connector"] },
      { version: "3.1.1", date: "30-06-2026", text: "Fixed link to Darktrace set up guide", contentTypes: [] },
      { version: "3.1.0", date: "17-06-2026", text: "Added modelBreaches and accountName to DarktraceIncidents_CL, accountName to DarktraceModelAlerts_CL. Updated analytic rules with Account entity mapping for SaaS/identity correlation.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "06-03-2026", text: "Added new Darktrace ActiveAI Security Platform CCF data connector, DCR, custom tables, workbook, and two new analytic rules; relabeled legacy REST API connector, workbook, and analytic rules as (Legacy)", contentTypes: ["Analytic Rule","Data Connector","Workbook"] },
    ],
  },
  {
    name: "Databahn",
    entries: [
      { version: "3.0.0", date: "11-03-2026", text: "Updated connector files to use template variables; updated documentation link; version bump to 3.0.0", contentTypes: [] },
      { version: "3.0.0", date: "11-03-2026", text: "Fix naming inconsistencies in DataBahn solution files.", contentTypes: [] },
    ],
  },
  {
    name: "Databricks",
    entries: [
      { version: "3.0.0", date: "09-12-2026", text: "Initial Solution Release. New CCF Data Connector 'DatabricksAuditLogs_CCF' for Databricks on AWS audit logs delivered to Amazon S3; 4 Analytic Rules; 3 Hunting Queries.", contentTypes: ["Analytic Rule","Hunting Query","Data Connector"] },
    ],
  },
  {
    name: "Datadog",
    entries: [
      { version: "3.1.1", date: "08-12-2026", text: "Promoted the Datadog CCF Data Connector for audit events, indexed logs, and security signals from public preview to general availability.", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "12-08-2026", text: "Replaced the audit-only Datadog CCF Data Connector with the combined Datadog connector for audit events, indexed logs, and security signals.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "06-08-2026", text: "Initial Solution Release. Added the Datadog Audit Logs CCF Data Connector.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Datalake to Sentinel",
    alias: "Datalake2Sentinel",
    entries: [
      { version: "3.0.0", date: "31-01-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Dataminr Pulse",
    entries: [
      { version: "3.0.5", date: "16-09-2025", text: "Updated Python version to 3.12 and Added Log Ingestion API support", contentTypes: [] },
      { version: "3.0.4", date: "12-09-2025", text: "Added support for Azure GovCloud", contentTypes: [] },
      { version: "3.0.3", date: "03-05-2024", text: "Repackaged for parser issue fix on reinstall", contentTypes: ["Parser"] },
      { version: "3.0.2", date: "14-12-2023", text: "Updated Data Connector code", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "06-12-2023", text: "Updated steps in DataConnector UI and README.md file.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "14-07-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Datawiza",
    entries: [
      { version: "3.0.2", date: "12-10-2026", text: "Added Workbook for Datawiza Access Proxy monitoring.", contentTypes: ["Workbook"] },
      { version: "3.0.1", date: "03-05-2026", text: "Added new analytics rules.", contentTypes: [] },
      { version: "3.0.0", date: "10-11-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Datazag",
    entries: [
      { version: "3.0.0", date: "27-08-2026", text: "Initial Datazag Threat Intelligence solution release.", contentTypes: [] },
    ],
  },
  {
    name: "Delinea Platform",
    entries: [
      { version: "3.0.1", date: "23-10-2026", text: "Fixed missing parameter in audit query.", contentTypes: [] },
      { version: "3.0.0", date: "29-09-2026", text: "Initial Solution Release with CCF data connector, ASIM parsers, analytic rules, hunting queries and workbooks.", contentTypes: ["Analytic Rule","Hunting Query","Data Connector","Workbook","Parser"] },
    ],
  },
  {
    name: "Delinea Secret Server",
    entries: [
      { version: "3.0.1", date: "11-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "20-09-2023", text: "Addition of new Delinea Secret Server AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Dev 0270 Detection and Hunting",
    entries: [
      { version: "3.2.3", date: "28-10-2026", text: "Updated Analytic Rule and XDR Detection (Dev-0270NewUserSep2022.yaml) to resolve Partner Center CredScan false positive.", contentTypes: ["Analytic Rule"] },
      { version: "3.2.2", date: "20-10-2026", text: "Added Defender XDR Custom Detections migrated from Analytic Rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "07-06-2024", text: "Added missing AMA Data Connector reference in Analytic Rule", contentTypes: ["Analytic Rule","Data Connector"] },
      { version: "3.0.0", date: "12-04-2024", text: "Updated Entity Mappings of Analytic Rule", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "Digital Guardian Data Loss Prevention",
    entries: [
      { version: "3.2.2", date: "01-11-2026", text: "Added Microsoft Defender XDR Custom Detections and Workbook migration support.", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "26-12-2024", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "25-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "09-10-2023", text: "Fixed KQL validation failure in Hunting Query (Digital Guardian - Users incidents)", contentTypes: ["Hunting Query"] },
    ],
  },
  {
    name: "Digital Shadows",
    entries: [
      { version: "3.1.0", date: "24-06-2026", text: "Migrated ingestion from the retiring HTTP Data Collector API to the Logs Ingestion API. New table DigitalShadows_V2_CL with clean PascalCase columns; legacy DigitalShadows_CL data ages out per workspace retention. New required deployment parameter DcrWorkspaceResourceId (full resource ID of the Log Analytics workspace). Function Apps now authenticate via system-assigned managed identity (Monitoring Metrics Publisher on the DCR); legacy WorkspaceID/WorkspaceKey parameters removed. Both Function Apps upgraded to Python 3.11. Analytic rules updated to query DigitalShadows_V2_CL while keeping detection logic intact via KQL project-rename aliases.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "04-06-2026", text: "Updated EventReportUrl construction in both Analytic Rules", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "DNS Essentials",
    entries: [
      { version: "3.2.2", date: "25-10-2026", text: "Added Defender XDR Custom Detections and XDR Workbooks for DNS Essentials migration, and repackaged the V3.1 solution.", contentTypes: ["Workbook"] },
      { version: "3.0.6", date: "09-09-2026", text: "Added DNSEssentialsCustomParser to parse and normalize the tables used in dependent Security Content.", contentTypes: [] },
      { version: "3.0.5", date: "02-09-2026", text: "Added a DNS summarization playbook that uses the Azure Monitor Logs Ingestion API and creates two new V1 summary tables: DNS_Summarized_Logs_ipV1_CL and DNS_Summarized_Logs_sourceInfoV1_CL, avoiding conflicts with existing tables", contentTypes: ["Playbook"] },
      { version: "3.0.4", date: "02-07-2025", text: "Updated new ThreatIntelIndicators table references using parser.", contentTypes: ["Parser"] },
      { version: "3.0.3", date: "28-11-2024", text: "Update Analytic Rule MultipleErrorsReportedForSameDNSQueryStaticThresholdBased.yaml to fix bug.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "29-07-2024", text: "Update Hunting Queries to fix TTP.", contentTypes: ["Hunting Query"] },
      { version: "3.0.1", date: "31-01-2024", text: "Updated the solution to fix Analytic Rules deployment issue.", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "DomainTools",
    entries: [
      { version: "3.2.2", date: "04-12-2026", text: "EnrichDomain saves to DomainToolsDomainEnrichment_CL with the Logs Ingestion API and the Function App's managed identity (the HTTP Data Collector API is retired); the ASIM DNS playbook no longer needs the workspace key. EnrichDomain fixes: IP addresses and bare suffixes are no longer sent to Iris Enrich, 100 domains per request, network errors and missing fields handled, duplicate SSL fields removed, a failed save returns an error.", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "29-01-2024", text: "App insights to LA change in data connector and repackage", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "DomainTools CCF",
    entries: [
      { version: "3.0.1", date: "16-09-2026", text: "Added API Key, Feed Types, Session ID, Query Window, and optional Top.", contentTypes: [] },
      { version: "3.0.1", date: "16-09-2026", text: "Switched to sessionID-based NDJSON (jsonl) polling and a 2 req/min rate limit.", contentTypes: [] },
      { version: "3.0.1", date: "16-09-2026", text: "Hides internal after, before, and fromBeginning.", contentTypes: [] },
      { version: "3.0.0", date: "02-09-2026", text: "Includes all CCF connector definitions and configurations.", contentTypes: [] },
      { version: "3.0.0", date: "02-09-2026", text: "Updated publisherId to address an issue identified during Microsoft Marketplace submission.", contentTypes: [] },
    ],
  },
  {
    name: "Doppel",
    entries: [
      { version: "3.0.1", date: "05-03-2025", text: "Fixed typo error in Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "03-12-2024", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "DORA Compliance",
    entries: [
      { version: "3.2.2", date: "04-11-2026", text: "Added Defender XDR Workbook (DORACompliance.json).", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "16-12-2025", text: "Initial Solution release", contentTypes: [] },
    ],
  },
  {
    name: "DPDP Compliance",
    entries: [
      { version: "3.2.2", date: "01-11-2026", text: "Migrated 1 Workbook (DPDPCompliance.json) to Defender XDR (XDR Workbooks/DPDPCompliance.json) and repackaged solution to v3.2.2.", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "26-01-2026", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Dragon Copilot",
    alias: "DragonCopilot",
    entries: [
      { version: "3.0.1", date: "04-09-2026", text: "Promoted the Dragon Copilot Data Connector to General Availability by removing the Preview designation", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "30-07-2026", text: "Releasing a new Microsoft Dragon Copilot solution in Content Hub with a Data Connector that ingests Dragon Copilot audit and activity logs into the standard DragonCopilot table", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Dragos",
    entries: [
      { version: "3.0.1", date: "16-10-2026", text: "Added Workbook for Dragos notifications monitoring.", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "10-01-2025", text: "Initial solution release.", contentTypes: [] },
    ],
  },
  {
    name: "Druva Data Security Cloud",
    alias: "DruvaDataSecurityCloud",
    entries: [
      { version: "3.0.0", date: "09-01-2025", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "DugganUSA Threat Intelligence",
    entries: [
      { version: "3.2.2", date: "13-12-2026", text: "Added the solution-level customer usage attribution tracking ID from Partner Center, updated the workbook to version 1.1.1, and regenerated the package with the V3.1 packaging tool, which requires solution version 3.2.2 or later.", contentTypes: ["Workbook"] },
      { version: "3.1.1", date: "09-12-2026", text: "Initial DugganUSA Threat Intelligence solution release, published by DugganUSA LLC as a Partner-supported solution: a connector page for the built-in Threat Intelligence - TAXII connector (one-step deployment with your API key), five analytic rules (IP indicator in ASIM network sessions, domain indicator in ASIM DNS activity, a working Entra ID sign-in from an IP indicator, a daily digest of failed sign-ins from IP indicators, key-shaped secrets written to logs), eight hunting queries (ASIM, Microsoft Defender XDR, a 30-day retro-hunt and a 30-day secret sweep) and a workbook (indicators by type and confidence, a 30-day lookback against your own logs, and DugganUSA Edge Shield blocks when that table exists).", contentTypes: ["Analytic Rule","Hunting Query","Workbook"] },
    ],
  },
  {
    name: "Dynamics 365",
    entries: [
      { version: "3.0.0 (Dynamics 365 CE Apps Solution)", date: "02-09-2024", text: "Fixed duplicate analytics rule query and Fixed Data Connector Title", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Dynatrace",
    entries: [
      { version: "3.0.5", date: "14-12-2026", text: "Removed the deprecated V1 data connectors and the deprecated Add_DynatraceApplicationSecurityAttackSourceIpThreatIntelligence playbook. Removed V1 references from Parsers (v3.1.0), Analytic Rules and workbook metadata. Removed Preview status from the V3 data connectors.", contentTypes: ["Analytic Rule","Data Connector","Playbook","Workbook","Parser"] },
      { version: "3.0.4", date: "30-06-2026", text: "Added V3 data connectors (DynatraceRuntimeVulnerabilitiesV3, DynatraceAttacksV3, DynatraceAuditLogsV3, DynatraceProblemsV3) using the Dynatrace Grail DQL Storage Query API with platform token authentication. Updated parsers (v3.0.0) to union V1, V2, and V3 sources. Added STIX 2.1 threat intelligence playbook (replaces deprecated tiIndicators playbook). Fixed TimeGenerated in DynatraceRuntimeVulnerabilitiesV3 DCR to use source event timestamp. Fixed AttackIdentifier casing in playbooks. Marked V1 connectors as deprecated.", contentTypes: ["Data Connector","Playbook","Parser"] },
      { version: "3.0.3", date: "28-04-2026", text: "Fixed timestamp type mismatch in Parsers (DynatraceAttacks, DynatraceAuditLogs, DynatraceProblems, DynatraceSecurityProblems): V1 Unix epoch millisecond fields now converted to datetime, resolving duplicate typed columns in query results. Marked Add_DynatraceApplicationSecurityAttackSourceIpThreatIntelligence playbook as deprecated due to the deprecation of the Microsoft Graph Security tiIndicators API and its connector in Logic Apps.", contentTypes: ["Playbook","Parser"] },
      { version: "3.0.2", date: "02-04-2026", text: "Added DCR based connectors.", contentTypes: [] },
      { version: "3.0.1", date: "18-01-2024", text: "Changes for rebranding from Microsoft 365 Defender to Microsoft Defender XDR, Updated user-agent strings used when calling Dynatrace REST API's, Added new Entity Mappings to Analytic Rules Aligned Playbook, Data Connector & Workbook version numbers with rest of solution.", contentTypes: ["Analytic Rule","Data Connector","Playbook","Workbook"] },
      { version: "3.0.0", date: "16-10-2023", text: "Enabled new api paging mode on Data Connector to fix issues related to polling Dynatrace REST API's with a large number of results.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "e DC Rule",
    alias: "eDCRule",
    entries: [
      { version: "3.0.0", date: "17-06-2026", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Eaton Foreseer",
    alias: "EatonForeseer",
    entries: [
      { version: "3.2.3", date: "17-04-2026", text: "Added XDR Detections and repackaged Solution for Defender XDR migration", contentTypes: [] },
      { version: "2.0.0", date: "01-01-2023", text: "Initial Solution release with Analytical Rule", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "Egress Defend",
    entries: [
      { version: "3.1.0", date: "01-09-2026", text: "Added a new Data Connector using the Logs Ingestion API (CCF RestApiPoller with DCR/DCE), replacing the retiring HTTP Data Collector API. Added a new Parser DefendAuditData_v4. Updated Analytic Rules, Workbook and Hunting Query to read from DefendAuditData_v4. The original connector, table and parser are unchanged, so existing installations keep working until the new connector is enabled.", contentTypes: ["Analytic Rule","Hunting Query","Data Connector","Workbook","Parser"] },
      { version: "3.0.0", date: "02-08-2023", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Egress Iris",
    entries: [
      { version: "3.0.0", date: "17-04-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Elastic Agent",
    alias: "ElasticAgent",
    entries: [
      { version: "3.0.1", date: "16-07-2026", text: "Promoted ElasticAgent CCF data connector from public preview to GA", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "11-05-2026", text: "Data Connector via Codeless Connector Framework added", contentTypes: ["Data Connector"] },
      { version: "2.0.0", date: "14-06-2022", text: "Data Connector customs added", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Elliot by Vision",
    entries: [
      { version: "3.2.2", date: "07-12-2026", text: "Initial Microsoft Sentinel Content Hub release: Vision Feeds codeless data connector (one API key and a list of feed IDs; each feed is read when connected and then once a day into ThreatIntelIndicators; the Threat Intelligence - TAXII connector is also supported), 3 analytic rules (ASIM Network Session, ASIM DNS, Microsoft Entra ID sign-ins), 3 hunting queries, the Elliot-Triage playbook (Elliot verdict, labels and an assessment comment on each incident, with its two automation rules), the Vision Feeds and Vision Infrastructure Context watchlists, and an overview workbook.", contentTypes: ["Analytic Rule","Hunting Query","Data Connector","Playbook","Workbook"] },
    ],
  },
  {
    name: "Endace",
    entries: [
      { version: "3.0.0", date: "30-06-2025", text: "Initial Release", contentTypes: [] },
    ],
  },
  {
    name: "Endpoint Threat Protection Essentials",
    entries: [
      { version: "3.2.1", date: "14-10-2026", text: "Updated solution and 15 disabled Defender XDR Custom Detections to V3.1 release version 3.2.1 with source-rule provenance, 26 reviewed decisions, and dependency mappings preserved.", contentTypes: [] },
      { version: "3.1.2", date: "12-10-2026", text: "Added 15 disabled Defender XDR Custom Detections with source-rule provenance and reviewed mappings. Offline authoring validation completed; runtime validation and alert parity not run.", contentTypes: [] },
      { version: "3.0.7", date: "18-08-2026", text: "Updated version and mapping of connectorId to dataTypes for multiple Analytic Rules and Hunting Queries.", contentTypes: ["Analytic Rule","Hunting Query"] },
      { version: "3.0.6", date: "20-07-2026", text: "Added Analytic Rule CertUtil Used for File Download.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.5", date: "18-11-2024", text: "Removed the broken URL in Analytic Rule and Hunting Query", contentTypes: ["Analytic Rule","Hunting Query"] },
      { version: "3.0.4", date: "10-06-2024", text: "Added entityMappings and added missing AMA DC reference in Analytical Rules and Hunting Queries", contentTypes: ["Analytic Rule","Hunting Query"] },
      { version: "3.0.3", date: "11-03-2024", text: "Added few Hunting Queries to detect Endpoint Threats", contentTypes: ["Hunting Query"] },
      { version: "3.0.2", date: "21-02-2024", text: "Tagged for dependent solutions for deployment", contentTypes: [] },
      { version: "3.0.1", date: "29-01-2024", text: "Added subTechniques in Template", contentTypes: [] },
      { version: "3.0.0", date: "25-10-2023", text: "Changes for rebranding from Microsoft 365 Defender to Microsoft Defender XDR", contentTypes: [] },
    ],
  },
  {
    name: "Ermes Browser Security",
    entries: [
      { version: "3.1.0", date: "12-12-2025", text: "Added custom API URL support and LogData field with additional event details", contentTypes: [] },
      { version: "3.0.3", date: "19-02-2024", text: "Updated _solutionVersion to dataConnectorCCPVersion.", contentTypes: [] },
      { version: "3.0.3", date: "19-02-2024", text: "Removed grant_type and added the Solution version to the query parameters", contentTypes: [] },
      { version: "3.0.2", date: "23-01-2024", text: "Updated paging type in CCP Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "28-11-2023", text: "Updated CCP Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "29-09-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "ESET Protect Platform",
    entries: [
      { version: "3.3.2", date: "10-12-2026", text: "Promoted the ESET Connect CCF Data Connector to General Availability (GA). Clarified the CloudOfficeTenantUuid custom-table description, documented legacy Function App table schemas, and fixed its table names to IntegrationTable_CL and IntegrationTableIncidents_CL; CCF polling configuration is unchanged.", contentTypes: ["Data Connector"] },
      { version: "3.3.1", date: "20-11-2026", text: "Corrected RestApiPoller delta-token property names and placement for incremental detection and incident ingestion. Transferred solution publisher and support ownership to Microsoft; the CCF connector is in public preview.", contentTypes: [] },
      { version: "3.3.0", date: "02-07-2026", text: "Created a new CCF Connector for all the products of ESET Protect Platform and updated the Parser to normalize data from both the legacy Azure Functions connector (IntegrationTable_CL) and the new CCF connector (IntegrationTableV2_CL)", contentTypes: ["Parser"] },
      { version: "3.1.1", date: "25-04-2025", text: "Add the location parameter to ARM template and update the email address.", contentTypes: [] },
      { version: "3.1.0", date: "06-02-2025", text: "Updated Data Connector FunctionApp code to work with old param and new", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "04-11-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "ESETPROTECT",
    entries: [
      { version: "3.0.0", date: "19-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Exabeam Advanced Analytics",
    entries: [
      { version: "3.0.2", date: "02-01-2025", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "27-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "24-07-2023", text: "Corrected the links in the solution.", contentTypes: [] },
    ],
  },
  {
    name: "ExtraHop",
    entries: [
      { version: "3.0.3", date: "28-09-2026", text: "Add support of flex consumption and private storage account in function app.", contentTypes: [] },
      { version: "3.0.2", date: "21-04-2026", text: "Add Log Ingestion API Support.", contentTypes: [] },
      { version: "3.0.1", date: "04-06-2025", text: "Updated Parser and Workbook to fix issue.", contentTypes: ["Workbook","Parser"] },
      { version: "3.0.0", date: "19-03-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "ExtraHop Reveal(x)",
    entries: [
      { version: "3.0.1", date: "11-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "13-09-2023", text: "Addition of new ExtraHop Reveal(x) AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "F5 Networks",
    entries: [
      { version: "3.0.1", date: "11-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "29-09-2023", text: "Addition of new F5 Networks AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "FalconFriday",
    entries: [
      { version: "3.0.0", date: "24-06-2024", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID and Added missing AMA Data Connector reference in Analytic rules.", contentTypes: ["Analytic Rule","Data Connector"] },
    ],
  },
  {
    name: "Feedly",
    entries: [
      { version: "3.0.7", date: "15-09-2026", text: "Fix DCR STIX Id: hash_sha256 is a string, do not wrap it in abs()", contentTypes: [] },
      { version: "3.0.6", date: "10-09-2026", text: "Fix DCR transformKql (use replace/pack so Connect can create the data collection rule)", contentTypes: [] },
      { version: "3.0.5", date: "28-08-2026", text: "Ingest Feedly IoCs into native ThreatIntelIndicators (SourceSystem=Feedly)", contentTypes: [] },
      { version: "3.0.4", date: "16-02-2026", text: "Migrate to CCF connector", contentTypes: [] },
      { version: "3.0.3", date: "28-11-2023", text: "Added missing python packages to the Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "10-11-2023", text: "Fixed the app service plan", contentTypes: [] },
      { version: "3.0.1", date: "25-10-2023", text: "Fixed the runtime of the functionapp for the Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "17-08-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Field Effect MDR",
    alias: "FieldEffectMDR",
    entries: [
      { version: "3.0.0", date: "16-04-2026", text: "Initial release of Field Effect MDR CCF connector.", contentTypes: [] },
    ],
  },
  {
    name: "Filewall for Microsoft 365",
    entries: [
      { version: "3.1.0", date: "06-11-2026", text: "Analytic rules alert by Filewall verdict (malware High, suspicious Medium) with file hash, mailbox, message and account entities. New analytic rule and hunting query correlate blocked files with Defender for Endpoint DeviceFileEvents. New parser FilewallM365EmailAttachmentEvent. New columns direction, source_folder, internet_message_id and report_url.", contentTypes: ["Analytic Rule","Hunting Query","Parser"] },
      { version: "3.0.0", date: "20-01-2026", text: "Includes all CCF connector definitions and configurations.", contentTypes: [] },
    ],
  },
  {
    name: "Fire Compass Risks",
    alias: "FireCompassRisks",
    entries: [
      { version: "3.0.0", date: "05-08-2026", text: "Initial CCF pull connector for FireCompass risk findings", contentTypes: [] },
    ],
  },
  {
    name: "FireEye Network Security",
    entries: [
      { version: "3.0.2", date: "21-11-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "10-07-2024", text: "Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "01-09-2023", text: "Addition of new FireEye Network Security AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Flare",
    entries: [
      { version: "3.1.0", date: "21-04-2026", text: "Updated Analytic Rules and Workbooks queries to be more accurate.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.1.0", date: "21-04-2026", text: "Added three new Analytic Rules and removed one.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "15-12-2025", text: "New CFF connector that replaces deprecated Rest API connector.", contentTypes: [] },
      { version: "3.0.0", date: "15-12-2025", text: "New Polling config for CFF connector.", contentTypes: [] },
      { version: "3.0.0", date: "15-12-2025", text: "New DCR config for CFF connector.", contentTypes: [] },
      { version: "3.0.0", date: "15-12-2025", text: "Added Table definition for FireworkV2_CL.", contentTypes: [] },
      { version: "3.0.0", date: "15-12-2025", text: "Fixed Analytic Rules to handle missing columns using column_ifexists().", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "15-12-2025", text: "Added ReleaseNotes.md file.", contentTypes: [] },
      { version: "1.0.0", date: "21-10-2021", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Forcepoint CASB",
    entries: [
      { version: "3.0.2", date: "27-11-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "15-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "31-08-2023", text: "Addition of new Forcepoint CASB AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Forcepoint CSG",
    entries: [
      { version: "3.0.3", date: "19-11-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "15-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "19-12-2023", text: "Workbook moved from standalone to solution and repackage", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "11-09-2023", text: "Addition of new Forcepoint CSG AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Forcepoint NGFW",
    entries: [
      { version: "3.0.2", date: "19-11-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "15-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "29-08-2023", text: "Addition of new Forcepoint NGFW AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Forescout (Legacy)",
    entries: [
      { version: "3.0.0", date: "20-06-2024", text: "Update in description changes", contentTypes: [] },
    ],
  },
  {
    name: "Forescout eyeInspect for OT Security",
    entries: [
      { version: "3.0.0", date: "14-07-2025", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Forescout Host Property Monitor",
    alias: "ForescoutHostPropertyMonitor",
    entries: [
      { version: "3.1.0", date: "07-07-2026", text: "Retained the legacy Forescout Host Property Monitor data connector alongside the new Codeless Connector Framework (CCF) push connector so the solution now ships both connector versions. The CCF connector adds a Data Collection Rule with three custom streams and tables (ForescoutHostProperties_CL, ForescoutPolicyStatus_CL, ForescoutComplianceStatus_CL). Updated solution and playbook support contact to Microsoft.", contentTypes: ["Data Connector","Playbook"] },
      { version: "3.0.0", date: "18-02-2025", text: "Added new Workbook Forescout Host Property Monitor Workbook.", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "18-02-2025", text: "Changes to Analytic Rules and Playbook corresponding to Customer table changes replaced HTTP Data Collector API with Log Ingestion API.", contentTypes: ["Analytic Rule","Playbook"] },
      { version: "2.0.1", date: "26-05-2022", text: "Updated Support details from Microsoft to Forescout.", contentTypes: [] },
      { version: "2.0.0", date: "05-11-2023", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "ForgeRock Common Audit for CEF",
    entries: [
      { version: "3.0.0", date: "01-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "2.0.0", date: "06-05-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Fortinet FortiGate Next-Generation Firewall connector for Microsoft Sentinel",
    entries: [
      { version: "3.2.2", date: "04-11-2026", text: "Added Defender XDR Workbook (Fortigate.json) and repackaged solution with V3.1 packaging.", contentTypes: ["Workbook"] },
      { version: "3.0.10", date: "23-10-2026", text: "Removed unused \"WEBSITE_NODE_DEFAULT_VERSION\": \"~10\" from the FortinetFortigateFunctionApp Playbook deployment configuration.", contentTypes: ["Playbook"] },
      { version: "3.0.9", date: "21-05-2026", text: "Updated Fortinetfortigate Playbook Function app to fix authlevel", contentTypes: ["Playbook"] },
      { version: "3.0.8", date: "26-02-2025", text: "Playbook functionApp code change", contentTypes: ["Playbook"] },
      { version: "3.0.7", date: "11-11-2024", text: "Removed Deprecated data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.6", date: "22-08-2024", text: "Deprecated data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.5", date: "05-04-2024", text: "Workbook queries are optimized to fix timeout issues", contentTypes: ["Workbook"] },
      { version: "3.0.4", date: "29-01-2024", text: "Classic app insights to Log analytics", contentTypes: [] },
      { version: "3.0.3", date: "07-11-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID.", contentTypes: [] },
      { version: "3.0.2", date: "10-08-2023", text: "Added the missing userAssignedIdentities field for UserAssigned type in the Playbooks", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "21-07-2023", text: "Updated the description in the solution", contentTypes: [] },
      { version: "3.0.0", date: "11-07-2023", text: "Updated the title, logo and the description in the solution", contentTypes: [] },
    ],
  },
  {
    name: "Fortinet FortiNDR Cloud",
    entries: [
      { version: "3.2.2", date: "18-11-2026", text: "Added Defender XDR Detection migrated from Analytic Rule, added XDR Workbook migrated from Workbook, and updated Data Connector Application Insights resource with WorkspaceResourceId", contentTypes: ["Analytic Rule","Data Connector","Workbook"] },
      { version: "3.1.1", date: "24-08-2026", text: "Adding Analytic Rule to comply with MISA requirements", contentTypes: ["Analytic Rule"] },
      { version: "3.1.0", date: "26-05-2026", text: "Updated to use LogIngestion instead of the deprecated HTTP Data Collector API", contentTypes: [] },
      { version: "3.0.3", date: "05-05-2025", text: "Use Flex Consumption plan to hold Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "30-09-2024", text: "Show mitre attack ids and link to detection rule page", contentTypes: [] },
      { version: "3.0.1", date: "31-05-2024", text: "Replace Metastream with FortiNDR Cloud API", contentTypes: [] },
      { version: "3.0.0", date: "29-02-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Fortinet FortiWeb Cloud WAF-as-a-Service connector for Microsoft Sentinel",
    entries: [
      { version: "3.2.2", date: "22-10-2026", text: "Added Defender XDR Custom Detections and XDR Workbook for Fortinet FortiWeb Cloud WAF-as-a-Service.", contentTypes: ["Workbook"] },
      { version: "3.0.3", date: "10-12-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "30-04-2024", text: "Repackaged for parser issue fix on reinstall", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "26-02-2024", text: "Addition of new Fortinet FortiWeb Cloud WAF AMA Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "11-07-2023", text: "Updated the title and the description of the solution", contentTypes: [] },
    ],
  },
  {
    name: "Gambit Security",
    alias: "GambitSecurity",
    entries: [
      { version: "3.0.0", date: "01-07-2026", text: "Initial release: Gambit Security Policy Issues push connector.", contentTypes: [] },
    ],
  },
  {
    name: "Garrison ULTRA",
    entries: [
      { version: "3.0.0", date: "22-11-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "GDPR Compliance & Data Security",
    entries: [
      { version: "3.2.2", date: "22-10-2026", text: "Added Defender XDR XDR Workbook for GDPR Compliance & Data Security.", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "15-12-2025", text: "Update the Workbook to include support for additional assets in the Watchlist.", contentTypes: ["Workbook"] },
      { version: "3.0.1", date: "18-11-2025", text: "Fixing Issue with Defender Portal", contentTypes: [] },
      { version: "3.0.0", date: "08-10-2025", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Gigamon Connector",
    entries: [
      { version: "3.0.1", date: "19-02-2026", text: "CCF Push Connector.", contentTypes: [] },
      { version: "3.0.0", date: "25-10-2023", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Git Hub",
    alias: "GitHub",
    entries: [
      { version: "3.5.4", date: "28-10-2026", text: "Migrated 13 Analytic Rules to Microsoft Defender XDR Custom Detections and packaged V3.1 solution.", contentTypes: ["Analytic Rule"] },
      { version: "3.5.3", date: "15-10-2026", text: "Added CCF rate-limit and Azure Storage migration guidance, clarified the Azure Government Blob streaming limitation in both audit connectors, and updated Azure Storage setup guidance. Documented Webhooks V1's Azure Government limitation and migration to V2; added automatic Azure Government authentication selection, deployment guidance, and an updated Function package for GitHub Webhooks V2, with connector metadata version 1.0.2.", contentTypes: [] },
      { version: "3.5.2", date: "15-09-2026", text: "Added new audit fields in the CCF and Azure Storage connectors while preserving existing output column names and types, providing shared documentation for the schema of V2 and V3 tables. Enabled system-assigned identity on new and existing Event Grid topics while preserving existing principals, tags, and attached user-assigned identities; Added Create/Use existing sender-permission choices.", contentTypes: [] },
      { version: "3.5.1", date: "13-08-2026", text: "Added source storage subscription and resource group details to the Azure Storage data connector request for authorization validation.", contentTypes: ["Data Connector"] },
      { version: "3.5.0", date: "30-07-2026", text: "Promoted the GitHub Azure Storage Audit Logs data connector to GA, add multi-stream support, and updated its generated configuration with advanced Event Grid filters.", contentTypes: ["Data Connector"] },
      { version: "3.4.0", date: "25-06-2026", text: "Added all api.request fields and created V3 table for AzStorage connector", contentTypes: [] },
      { version: "3.3.1", date: "17-06-2026", text: "Added SAS related instruction.", contentTypes: [] },
      { version: "3.3.0", date: "04-06-2026", text: "Introducing a new Azure Storage CCF GitHub Audit Log Connector for Public Preview.", contentTypes: [] },
      { version: "3.2.1", date: "04-05-2026", text: "Migrated Parsers and Workbooks to githubscanaudit CLv1 & CLv2 union alias.", contentTypes: ["Workbook","Parser"] },
      { version: "3.2.0", date: "24-04-2026", text: "Added GitHub Webhook V2 data connector (CLv2/Logs Ingestion API) public preview.", contentTypes: ["Data Connector"] },
      { version: "3.1.4", date: "19-03-2026", text: "Fix NRT 2FA rule for new parser format.", contentTypes: ["Parser"] },
      { version: "3.1.3", date: "29-01-2026", text: "Promoted GitHub Enterprise Cloud Audit Log CCF connector from Public Preview to GA.", contentTypes: [] },
      { version: "3.1.2", date: "24-11-2025", text: "Added clarity to Github Enterprise Audit CCF connector definition to use API URL.", contentTypes: [] },
      { version: "3.1.1", date: "13-11-2025", text: "Fixed URL handling for GitHub Enterprise Audit CCF connector.", contentTypes: [] },
      { version: "3.1.0", date: "05-11-2025", text: "Updated Github Enterprise Audit CCF connector to use full URL instead of enterprise name.", contentTypes: [] },
      { version: "3.0.9", date: "05-09-2025", text: "Enhancements to user guidance for connecting GitHub Enterprise audit logs connector", contentTypes: [] },
      { version: "3.0.8", date: "26-08-2025", text: "Removed deprecated tag from webhook connector.", contentTypes: [] },
      { version: "3.0.7", date: "19-06-2025", text: "Introducing a new CCF-based GitHub Enterprise Audit connector to replace the CLV1 connector", contentTypes: [] },
      { version: "3.0.6", date: "26-04-2024", text: "Repackaged for fix on parser in maintemplate to have old parsername and parentid.", contentTypes: ["Parser"] },
      { version: "3.0.5", date: "18-04-2024", text: "Repackaged to fix parser issue.", contentTypes: ["Parser"] },
      { version: "3.0.4", date: "04-04-2024", text: "Updated Entity Mappings in Analytic Rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.3", date: "31-01-2024", text: "Updated the solution to fix Analytic Rules deployment issue.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "06-11-2023", text: "Updated the Workbook name to resolve the issue of multiple keywords.", contentTypes: ["Workbook"] },
      { version: "3.0.1", date: "22-08-2023", text: "Modified GitHubWorkbook to add new features (a.Filtering by organizations, b.Filtering by repository topics).", contentTypes: [] },
      { version: "3.0.0", date: "17-07-2023", text: "Data Connectors description updated & Code Enhancements added for Workbooks.", contentTypes: ["Data Connector","Workbook"] },
    ],
  },
  {
    name: "GitLab",
    entries: [
      { version: "3.2.3", date: "08-11-2026", text: "Updated Defender XDR Custom Detections (GitLab_ExternalUser.yaml, GitLab_LocalAuthNoMFA.yaml, GitLab_PAT_Repo.yaml, GitLab_RepoVisibilityChange.yaml) to use GitLabAudit parser table identifier", contentTypes: ["Parser"] },
      { version: "3.2.2", date: "28-10-2026", text: "Added Defender XDR Custom Detections and updated Analytic Rules (GitLab_PAT_Repo.yaml, GitLab_Repo_Deletion.yaml, GitLab_SignInBurst.yaml, GitLab_Impersonation.yaml) and Parser (GitLabApp.yaml)", contentTypes: ["Analytic Rule","Parser"] },
      { version: "3.0.3", date: "13-10-2026", text: "Corrected entity-mapped column names and updated the saved-searches API version", contentTypes: [] },
      { version: "3.0.2", date: "12-12-2024", text: "Removed Deprecated Data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "24-07-2023", text: "Deprecated data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "11-07-2023", text: "Modifying text as there is rebranding from Azure Active Directory to Microsoft Entra ID", contentTypes: [] },
    ],
  },
  {
    name: "Global Secure Access",
    entries: [
      { version: "3.2.2", date: "25-10-2026", text: "Added Defender XDR Custom Detection Analytic Rules and migrated Workbooks to Defender XDR.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.4", date: "15-04-2026", text: "Updated workbooks to support the new Entra traffic type; Fixed regex in GSA - TI URL Entity analytic rule for correct URL indicator matching", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.3", date: "25-02-2026", text: "Modified the query period for the Analytic Rule: [GSA - Detect Abnormal Deny Rate for Source to Destination IP]", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "04-02-2026", text: "Added new Analytic Rules", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "16-09-2025", text: "Made an update to the logic of the Abnormal Port-to-Protocol Analytic Rule", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "01-08-2025", text: "Updates to the workbook to improve the clarity and consistency of titles for visualizations", contentTypes: ["Workbook"] },
    ],
  },
  {
    name: "Google Apigee",
    entries: [
      { version: "3.1.2", date: "15-12-2026", text: "Updated Data Connector onboarding with shared authentication, dedicated Pub/Sub resources, Terraform and manual setup, and troubleshooting.", contentTypes: ["Data Connector"] },
      { version: "3.1.1", date: "20-08-2025", text: "Moving Google Apigee CCF Data Connector to GA", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "20-05-2025", text: "Migrated the Function app connector to CCF Data Connector and Updated the Parser", contentTypes: ["Data Connector","Parser"] },
      { version: "3.1.0", date: "28-02-2025", text: "Added new CCP Data Connector to the Solution", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "05-09-2024", text: "Updated the python runtime version to 3.11 in Data Connector Function APP", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Google Cloud Platform Audit Logs",
    entries: [
      { version: "3.2.3", date: "22-10-2026", text: "Fixed Custom Detection deployment by retaining the DNS zone name in custom details instead of an incomplete DNS entity mapping.", contentTypes: [] },
      { version: "3.2.2", date: "20-10-2026", text: "Migrated 7 Analytic Rules to Defender XDR Custom Detections (V3.1 hybrid package).", contentTypes: ["Analytic Rule"] },
      { version: "3.0.3", date: "28-07-2026", text: "Added a new workbook for Google Cloud Platform Audit Logs.", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "19-01-2026", text: "Added new GCP security Analytic Rules and Hunting Queries", contentTypes: ["Analytic Rule","Hunting Query"] },
      { version: "3.0.1", date: "28-04-2025", text: "Updated Data Connector definition file and fixed overlapping collector issue.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "15-01-2024", text: "Created CCP Package", contentTypes: [] },
    ],
  },
  {
    name: "Google Cloud Platform CDN",
    alias: "GoogleCloudPlatformCDN",
    entries: [
      { version: "3.0.2", date: "15-12-2026", text: "Updated Data Connector onboarding with shared authentication, dedicated Pub/Sub resources, Terraform and manual setup, and troubleshooting.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "13-08-2025", text: "Google Cloud Platform CDN CCF Connector moving to GA.", contentTypes: [] },
      { version: "3.0.0", date: "20-03-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Google Cloud Platform Cloud Monitoring",
    entries: [
      { version: "3.0.3", date: "21-01-2026", text: "Updated Data Connector to support dynamic Redirect URI", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "26-08-2025", text: "Moving Google Cloud Platform Cloud Monitoring CCF Data Connector to GA.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "07-07-2025", text: "Migrated the Function app connector to new CCF Data Connector - *Google Cloud Platform Cloud Monitoring* and updated Parser.", contentTypes: ["Data Connector","Parser"] },
      { version: "3.0.0", date: "05-09-2024", text: "Updated the python runtime version to 3.11 in Function App Data Connector.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Google Cloud Platform Cloud Run",
    entries: [
      { version: "3.0.2", date: "15-12-2026", text: "Updated Data Connector onboarding with shared authentication, dedicated Pub/Sub resources, Terraform and manual setup, and troubleshooting.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "02-09-2025", text: "GCP Cloud Run CCF Conector moving to GA", contentTypes: [] },
      { version: "3.0.0", date: "14-07-2025", text: "Initial Solution Release and Added new CCF Data Connector.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Google Cloud Platform Compute Engine",
    entries: [
      { version: "3.0.2", date: "15-12-2026", text: "Updated Data Connector onboarding with shared authentication, dedicated Pub/Sub resources, Terraform and manual setup, and troubleshooting.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "28-08-2025", text: "Moving Google Cloud Platform Compute Engine CCF Data Connector to GA.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "17-07-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Google Cloud Platform DNS",
    alias: "GoogleCloudPlatformDNS",
    entries: [
      { version: "3.2.2", date: "28-10-2026", text: "Added Defender XDR analytics detections and workbooks for Google Cloud Platform DNS.", contentTypes: ["Workbook"] },
      { version: "3.0.5", date: "29-07-2025", text: "Removed Deprecated Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "26-06-2025", text: "Moving CCF Connector - *Google Cloud Platform DNS* from Public preview to GA.", contentTypes: [] },
      { version: "3.0.3", date: "09-05-2025", text: "Implemented Standard table Functionality to CCF Connector - *Google Cloud Platform DNS*.", contentTypes: [] },
      { version: "3.0.2", date: "11-02-2025", text: "Migrated the Function app connector to CCP Data Connctor and Updated Parser.", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "10-09-2024", text: "Repackaged solution to add existing Parser.", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "04-09-2024", text: "Updated the python runtime version to 3.11 Function app Data Connector.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Google Cloud Platform Firewall Logs",
    entries: [
      { version: "3.0.2", date: "15-12-2026", text: "Updated Data Connector onboarding with shared authentication, dedicated Pub/Sub resources, Terraform and manual setup, and troubleshooting.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "28-05-2025", text: "Updated Data Connector to add support for multiple collectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "19-11-2024", text: "Initial Solution release", contentTypes: [] },
    ],
  },
  {
    name: "Google Cloud Platform IAM",
    alias: "GoogleCloudPlatformIAM",
    entries: [
      { version: "3.2.2", date: "21-10-2026", text: "Migrated Analytic Rules to Defender XDR Custom Detections and the Workbook to an XDR Workbook; fixed isnotempty usage in the Workbook query.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.7", date: "28-08-2025", text: "Improved type handling in the parser query by explicitly converting certain fields to bool and datetime.", contentTypes: ["Parser"] },
      { version: "3.0.6", date: "31-07-2025", text: "Removed deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.5", date: "27-06-2025", text: "GoogleCloudPlatformIAM CCF Data Connector moving to GA", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "13-06-2025", text: "Updated Standard Table configuration in CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "28-05-2025", text: "Implementation of Standard Table functionality to CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "18-02-2025", text: "Migrated the Function app connector to CCP Data Connctor and Updated Parser.", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "10-09-2024", text: "Repackaged solution to add existing Parser.", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "04-09-2024", text: "Updated the python runtime version to 3.11.", contentTypes: [] },
    ],
  },
  {
    name: "Google Cloud Platform IDS",
    alias: "GoogleCloudPlatformIDS",
    entries: [
      { version: "3.0.2", date: "15-12-2026", text: "Updated Data Connector onboarding with shared authentication, dedicated Pub/Sub resources, Terraform and manual setup, and troubleshooting.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "13-08-2025", text: "Google Cloud Platform IDS CCF Data Connector moving to GA", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "11-03-2025", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Google Cloud Platform Load Balancer Logs",
    entries: [
      { version: "3.0.2", date: "15-12-2026", text: "Updated Data Connector onboarding for dedicated Pub/Sub resources and shared authentication, and documented the custom log table.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "28-03-2025", text: "Moving Solution from Public Preview to Globally available.", contentTypes: [] },
      { version: "3.0.0", date: "14-02-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Google Cloud Platform NAT",
    alias: "GoogleCloudPlatformNAT",
    entries: [
      { version: "3.0.2", date: "15-12-2026", text: "Updated Data Connector onboarding with shared authentication, dedicated Pub/Sub resources, Terraform and manual setup, and troubleshooting.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "03-09-2025", text: "Google Cloud Platform NAT CCF Data Connector moving to GA", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "17-07-2025", text: "Initial Solution Release.", contentTypes: [] },
      { version: "3.0.0", date: "17-07-2025", text: "Added new CCF Connector - *GCPNATLogsCCPDefinition.*", contentTypes: [] },
    ],
  },
  {
    name: "Google Cloud Platform Resource Manager",
    alias: "GoogleCloudPlatformResourceManager",
    entries: [
      { version: "3.0.2", date: "15-12-2026", text: "Updated Data Connector onboarding with shared authentication, dedicated Pub/Sub resources, Terraform and manual setup, and troubleshooting.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "02-09-2025", text: "GCP Resource Manager CCF Conector moving to GA", contentTypes: [] },
      { version: "3.0.0", date: "18-06-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Google Cloud Platform Security Command Center",
    entries: [
      { version: "3.2.5", date: "03-12-2026", text: "Added CCF Data Connector source files (GoogleSCC_CCP), migrated Workbook to Defender XDR (XDR Workbooks/GCPSecurityCommandCenter.json), and synchronized V3.1 hybrid package for version 3.2.5.", contentTypes: ["Data Connector","Workbook"] },
      { version: "3.2.4", date: "01-12-2026", text: "Updated Data Connector to CCF (GoogleSCC_CCP), restoring workspace resource ID and deployment-context parameter definitions from package 3.0.7 to fix undefined ARM references. Added Workbook for unified monitoring and visibility.", contentTypes: ["Data Connector","Workbook"] },
      { version: "3.2.3", date: "19-11-2026", text: "Updated Data Connector UI type from static to generic.", contentTypes: ["Data Connector"] },
      { version: "3.2.2", date: "22-10-2026", text: "Added Defender XDR custom detections and V3.1 hybrid solution package.", contentTypes: [] },
      { version: "3.0.7", date: "11-11-2025", text: "Add New Analytic Rules and Hunting Queries", contentTypes: ["Analytic Rule","Hunting Query"] },
      { version: "3.0.6", date: "12-11-2024", text: "Modified datatype query for Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.5", date: "16-05-2024", text: "Modification in Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "28-02-2024", text: "Initial solution release", contentTypes: [] },
    ],
  },
  {
    name: "Google Cloud Platform SQL",
    alias: "GoogleCloudPlatformSQL",
    entries: [
      { version: "3.0.2", date: "15-12-2026", text: "Updated Data Connector onboarding with shared authentication, dedicated Pub/Sub resources, Terraform and manual setup, and troubleshooting.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "02-09-2025", text: "GCP Cloud SQL CCF Conector moving to GA", contentTypes: [] },
      { version: "3.0.0", date: "16-07-2025", text: "Initial Solution Release and Added new CCF Data Connector.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Google Cloud Platform VPC Flow Logs",
    entries: [
      { version: "3.0.2", date: "15-12-2026", text: "Updated Data Connector onboarding with shared authentication, dedicated Pub/Sub resources, Terraform and manual setup, and troubleshooting.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "26-06-2025", text: "GCP Pub/Sub VPC Flow Logs CCF Connector moving to GA.", contentTypes: [] },
      { version: "3.0.0", date: "26-02-2025", text: "Initial Solution Release.", contentTypes: [] },
      { version: "3.0.0", date: "26-02-2025", text: "New CCP Data Connector 'GCP Pub/Sub VPC Flow Logs'.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Google Directory",
    alias: "GoogleDirectory",
    entries: [
      { version: "3.0.0", date: "15-05-2026", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Google Kubernetes Engine",
    entries: [
      { version: "3.2.2", date: "03-12-2026", text: "Updated the GKE Data Connector to use one collector per Pub/Sub subscription, route logs to the six existing tables, and populate GKEAudit.logName for new records. Disconnect legacy collectors before connecting the replacement; the connector UI warns against subscription sharing and recommends using the provided Terraform scripts.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "27-02-2026", text: "Update Google Kubernetes Engine CCF Data Connector with GA Public Documentation, updated GCP Grid to have Stream information.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "06-10-2025", text: "Google Kubernetes Engine CCF Data Connector Moving to GA.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "08-04-2025", text: "Initial Solution Release.", contentTypes: [] },
      { version: "3.0.0", date: "08-04-2025", text: "New CCF Data Connector 'Google Kubernetes Engine'.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Google Sec Ops",
    alias: "GoogleSecOps",
    entries: [
      { version: "3.0.0", date: "04-05-2026", text: "Initial Solution for Google SecOps with Data Connector, Parser and Analytic Rules", contentTypes: ["Analytic Rule","Data Connector","Parser"] },
    ],
  },
  {
    name: "Google Threat Intelligence",
    entries: [
      { version: "3.3.2", date: "03-11-2026", text: "- Updated Playbook *GTI Threat List*: the hourly request now uses the threat list generated 2 hours before the current UTC time (T-2h) as required by the Threat List API, replacing the time zone based offset.", contentTypes: ["Playbook"] },
      { version: "3.3.2", date: "03-11-2026", text: "- Added the WorkspaceName parameter to the Playbook *GTI Threat List* and passed the resolved workspace ID to the *Upload STIX Objects* action.", contentTypes: ["Playbook"] },
      { version: "3.3.1", date: "07-10-2026", text: "- Added Playbook *GTI Session Assistant*.", contentTypes: ["Playbook"] },
      { version: "3.3.1", date: "07-10-2026", text: "- Added x-tool: ms-sentinel-gti header to all GTI API calls.", contentTypes: [] },
      { version: "3.3.0", date: "23-07-2026", text: "- Added Data Connector *GTI Vulnerabilities* (Codeless Connector Framework, Log Ingestion API).", contentTypes: ["Data Connector"] },
      { version: "3.3.0", date: "23-07-2026", text: "- Added Parser *GTIVulnerabilities*, Analytics Rules, Playbooks and Workbook *Google Threat Intelligence*.", contentTypes: ["Playbook","Workbook","Parser"] },
      { version: "3.2.3", date: "04-06-2026", text: "- Added Data Connector *GTI Relevance System Alerts* (Azure Function App, Log Ingestion API).", contentTypes: ["Data Connector"] },
      { version: "3.2.3", date: "04-06-2026", text: "- Added Parser *GTIRelevanceSystemAlerts*.", contentTypes: ["Parser"] },
      { version: "3.2.3", date: "04-06-2026", text: "- Added Analytics Rules: GTI High Relevance Alerts, GTI High & Critical Priority Alerts, GTI Data Leak Alerts, GTI Initial Access Broker Alerts, GTI Insider Threat Alerts, GTI Relevance System Alerts Incident by Alert ID.", contentTypes: [] },
      { version: "3.2.3", date: "04-06-2026", text: "- Added Custom Connector manual prerequisite for Playbooks.", contentTypes: ["Playbook"] },
      { version: "3.2.2", date: "02-12-2025", text: "- Included new Analytics Rules and Hunting Queries to improve detection capabilities and support proactive investigation.", contentTypes: ["Hunting Query"] },
      { version: "3.2.2", date: "02-12-2025", text: "- Filtering threat lists", contentTypes: [] },
      { version: "3.2.2", date: "02-12-2025", text: "- Migrating to Upload STIX Objects", contentTypes: [] },
      { version: "3.2.1", date: "25-08-2025", text: "Fix IoC Stream ingestion bug for results with more than 40 items due to a cursor iteration error.", contentTypes: [] },
      { version: "3.2.0", date: "20-05-2025", text: "New Playbook added *IoC Stream Threat Intelligence*.", contentTypes: ["Playbook"] },
      { version: "3.2.0", date: "20-05-2025", text: "Added x-tool header in Playbook Customer Connector.", contentTypes: ["Playbook"] },
      { version: "3.1.0", date: "29-01-2025", text: "New *Threat Intelligence Ingestion* Playbook added.", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "05-12-2024", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Google Workspace Reports",
    alias: "GoogleWorkspaceReports",
    entries: [
      { version: "3.2.2", date: "20-10-2026", text: "Added Defender XDR Custom Detections migrated from Analytic Rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.2.1", date: "02-10-2026", text: "Removed Google Workspace DCR EventParameters post-processing transform.", contentTypes: [] },
      { version: "3.2.0", date: "28-09-2026", text: "Added alias-based multi-tenant connection management to the Google Workspace CCF connector across all 22 activity pollers, including Gmail.", contentTypes: [] },
      { version: "3.1.0", date: "04-09-2026", text: "Added Gmail activity log ingestion and updated the parser to support the standard GoogleWorkspaceReports table while retaining legacy custom tables", contentTypes: ["Parser"] },
      { version: "3.0.6", date: "29-07-2026", text: "Fixed Data Connector bug where product_bucket and scope_name fields in token authorize events only preserved the last scope_data entry. Added DCR transformKql to reconstruct all product buckets from the correctly ingested scope array.", contentTypes: ["Data Connector"] },
      { version: "3.0.5", date: "29-06-2026", text: "Updated queryWindowDelayInMin for Google Workspace Connector", contentTypes: [] },
      { version: "3.0.4", date: "26-03-2026", text: "Updated Data Connector Configuration steps", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "21-01-2026", text: "Updated Data Connector to support dynamic Redirect URI", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "26-08-2025", text: "Moving GoogleWorkspaceReports CCF Data Connector to GA.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "14-07-2025", text: "Added new CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "06-09-2024", text: "Updated the python runtime version to 3.11.", contentTypes: [] },
    ],
  },
  {
    name: "Gravity Zone",
    alias: "GravityZone",
    entries: [
      { version: "3.0.1", date: "28-04-2026", text: "Added analytic rule template", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "21-04-2026", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "GreyNoise Threat Intelligence",
    alias: "GreyNoiseThreatIntelligence",
    entries: [
      { version: "3.1.2", date: "24-09-2026", text: "Moved the Analytic Rules and Workbook from the retired ThreatIntelligenceIndicator table to ThreatIntelIndicators. The Data Connector now runs on Python 3.12 with GreyNoise SDK 3.1.0, and waits out GreyNoise and Sentinel API rate limits instead of failing. Indicator tags now show GreyNoise tag names.", contentTypes: ["Analytic Rule","Data Connector","Workbook"] },
      { version: "3.1.1", date: "09-04-2026", text: "Fix packaging issues, updated Data Connector status query and workbook templates to reflect the new ThreatIntelIndicators table", contentTypes: ["Data Connector","Workbook"] },
      { version: "3.1.0", date: "12-03-2026", text: "Updated to use GreyNoise Python SDK v3.0.3, updated Data Connector instructions, Fixed python module mismatches, bumped Az Functions Runtime", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "17-07-2025", text: "Updated to use GreyNoise Python SDK v3.0.1, use new Threat Intel API, updated requirements.txt, updated Data Connector instructions", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "30-05-2024", text: "Added missing AMA Data Connector reference in Analytic rules", contentTypes: ["Analytic Rule","Data Connector"] },
      { version: "3.0.1", date: "29-11-2023", text: "Updated the Data Connector Instructions, Fixed a Data Connector bug with Benign Indicator Ingest", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "21-09-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Group-IB",
    entries: [
      { version: "3.0.0", date: "01-10-2026", text: "Initial solution package: 37 playbooks (26 scheduled Group-IB TI collectors, the indicator-processor playbook, 10 enrichment playbooks) using the Logs Ingestion API and the Microsoft Sentinel threat intelligence upload API.", contentTypes: ["Playbook"] },
    ],
  },
  {
    name: "Halcyon",
    entries: [
      { version: "3.2.1", date: "16-12-2026", text: "Fixes connector deployment failing when the legacy HalcyonEvents_CL table was previously deleted. No action is required for existing 3.2.0 installations; the HalcyonEvents_CL table is no longer used and may be safely deleted.", contentTypes: [] },
      { version: "3.2.0", date: "10-06-2026", text: "New connector, new event and alert tables with OCSF schema, and parsers", contentTypes: ["Parser"] },
      { version: "3.1.0", date: "24-03-2026", text: "Update Connector to receive events with OCSF schemas", contentTypes: [] },
      { version: "3.0.0", date: "09-12-2025", text: "Initial Solution release", contentTypes: [] },
    ],
  },
  {
    name: "HIPAA Compliance",
    entries: [
      { version: "3.2.2", date: "02-11-2026", text: "Added Defender XDR Workbook HIPAACompliance.json and repackaged to 3.2.2", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "22-10-2025", text: "Initial Solution release", contentTypes: [] },
    ],
  },
  {
    name: "Holm Security",
    alias: "HolmSecurity",
    entries: [
      { version: "3.0.2", date: "30-03-2026", text: "Initial release of the Data Connector for Holm Security using CCF; ingests network and web assets from the Holm Security VMP API, supports pagination, daily polling, and configurable regional API base URLs.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "05-10-2023", text: "Minor fixes.", contentTypes: [] },
      { version: "3.0.0", date: "28-09-2023", text: "Repackaged with V3.", contentTypes: [] },
      { version: "2.0.0", date: "17-02-2022", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Honey Forge",
    alias: "HoneyForge",
    entries: [
      { version: "3.0.0", date: "09-10-2026", text: "Initial release of HoneyForge Threat Detection solution", contentTypes: [] },
    ],
  },
  {
    name: "Honey Labs",
    alias: "HoneyLabs",
    entries: [
      { version: "3.0.1", date: "26-11-2026", text: "Playbook comments on addresses seen only by interactive sensors and tags incidents again; workbook labels confidence 50 (Mozi peer URLs); new logo.", contentTypes: ["Playbook","Workbook"] },
      { version: "3.0.0", date: "12-11-2026", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Hubspot",
    entries: [
      { version: "3.0.0", date: "15-12-2025", text: "Initial release with CCF connector", contentTypes: [] },
    ],
  },
  {
    name: "HYAS",
    entries: [
      { version: "3.0.0", date: "21-02-2024", text: "Renamed older Playbooks added new Playbooks", contentTypes: ["Playbook"] },
    ],
  },
  {
    name: "HYAS Protect",
    entries: [
      { version: "3.0.2", date: "04-06-2024", text: "Updated Parser and Data connector", contentTypes: ["Data Connector","Parser"] },
      { version: "3.0.1", date: "23-04-2024", text: "Updated Solution version for Partner Center policy regulations", contentTypes: [] },
      { version: "3.0.0", date: "22-09-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Hybrid Attack - Cloud & Identity",
    entries: [
      { version: "3.0.1", date: "11-12-2026", text: "Replaced invalid tactic ValidAccounts with InitialAccess in four Hunting Queries and added Execution to the WMI query", contentTypes: ["Hunting Query"] },
      { version: "3.0.0", date: "26-06-2026", text: "Private Preview Release", contentTypes: [] },
    ],
  },
  {
    name: "iboss",
    entries: [
      { version: "3.1.3", date: "24-06-2026", text: "Added Malware/C2 Analytics Rules and made minor bug fixes", contentTypes: [] },
      { version: "3.1.2", date: "07-01-2025", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.1.1", date: "18-09-2024", text: "Updated AMA and legacy OMS connector to use new iboss field", contentTypes: [] },
      { version: "3.1.0", date: "05-09-2024", text: "Updated AMA connector with iboss specific instructions", contentTypes: [] },
      { version: "3.0.1", date: "12-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "20-09-2023", text: "Addition of new Iboss AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Illumio Core",
    entries: [
      { version: "3.0.3", date: "27-11-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "15-07-2024", text: "Deprecating data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "12-09-2023", text: "Addition of new Illumio Core AMA Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "24-07-2023", text: "Corrected the links in the solution.", contentTypes: [] },
    ],
  },
  {
    name: "Illumio Insight",
    entries: [
      { version: "3.3.4", date: "25-11-2026", text: "Change of data type for CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.3.3", date: "17-05-2026", text: "Description , Polling api and Table columns changes for CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.3.2", date: "29-09-2025", text: "Dsecription , Instruction changes for CCF Data Connector , changing ps script to change desriptions in UiDefnition.", contentTypes: ["Data Connector"] },
      { version: "3.3.1", date: "12-09-2025", text: "Adding iIlumio InsightsSummary CCF Data Connector to Illumio Insights Solution, changing URL of Illumio Resources to gw.console.illum.io", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "10-08-2025", text: "Corrected the links in the solution.", contentTypes: [] },
    ],
  },
  {
    name: "Illumio SaaS",
    alias: "IllumioSaaS",
    entries: [
      { version: "3.4.3", date: "25-11-2026", text: "Upgraded Playbook Function App runtime to Node.js 22 and refreshed dependencies to remediate CVE-2026-111497.", contentTypes: ["Playbook"] },
      { version: "3.4.3", date: "25-11-2026", text: "Rebuilt IllumioEventsConn and IllumioQueueTrigger function packages with refreshed requirements.txt (aiobotocore 2.26.0 / urllib3 >=2.8.0) and removed bundled dev artifacts to fully clear urllib3 vulnerability findings (CVE-2026-97687, CVE-2026-97689).", contentTypes: [] },
      { version: "3.4.2", date: "27-10-2026", text: "Upgraded aiobotocore to 2.26.0 to remediate urllib3 vulnerabilities (CVE-2026-97687, CVE-2026-97689).", contentTypes: [] },
      { version: "3.4.1", date: "13-03-2026", text: "Update function app to use Managed Identity.", contentTypes: [] },
      { version: "3.4.0", date: "03-02-2025", text: "Added 2 new Parser.", contentTypes: ["Parser"] },
      { version: "3.4.0", date: "03-02-2025", text: "Added new connectorid SyslogAma to Analytic Rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.4.0", date: "03-02-2025", text: "Resolved Playbook deployment error.", contentTypes: ["Playbook"] },
      { version: "3.4.0", date: "03-02-2025", text: "Made minor visualization changes to Workbooks.", contentTypes: ["Workbook"] },
      { version: "3.3.0", date: "12-12-2024", text: "Version fixed 3.2.3 to 3.3.0.", contentTypes: [] },
      { version: "3.2.2", date: "24-10-2024", text: "Bump up package to 3.2.2 version.", contentTypes: [] },
      { version: "3.2.0", date: "01-10-2024", text: "Added new Analytic Rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.1.0", date: "04-08-2024", text: "Solution packaged with Modified logo link.", contentTypes: [] },
      { version: "3.0.0", date: "13-05-2024", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Illusive Platform",
    entries: [
      { version: "3.0.1", date: "12-07-2024", text: "Deprecating data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "13-09-2023", text: "Addition of new Illusive Platform AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Imperva Cloud WAF",
    alias: "ImpervaCloudWAF",
    entries: [
      { version: "3.1.3", date: "07-07-2026", text: "Promoted the Imperva Cloud WAF CCF Connector to General Availability", contentTypes: [] },
      { version: "3.1.2", date: "10-06-2026", text: "Modify to use CommonEventFormatTransformer to fix data ingestion issues", contentTypes: [] },
      { version: "3.1.1", date: "10-04-2026", text: "Add \"CsvEscapeMode\": \"NoEscape\" to prevent logs with embedded JSON from being dropped during ingestion", contentTypes: [] },
      { version: "3.1.0", date: "30-03-2026", text: "Promoted the Imperva Cloud WAF CCF connector to Public Preview", contentTypes: [] },
      { version: "3.0.2", date: "06-06-2025", text: "Migrated the Function app connector to CCF Data connector and updated Parser", contentTypes: ["Data Connector","Parser"] },
      { version: "3.0.1", date: "07-11-2024", text: "Added existing *Parser* into the solution", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "22-08-2024", text: "Updated the python runtime version to 3.11", contentTypes: [] },
    ],
  },
  {
    name: "Infoblox",
    entries: [
      { version: "3.1.3", date: "17-12-2026", text: "Secured the Dossier lookup endpoint with Microsoft Entra authentication, added input validation and KQL string escaping, fixed the playbook table schema names by changing them from dynamic to static, and added descriptions to the custom table schemas for all tables.", contentTypes: ["Playbook"] },
      { version: "3.1.2", date: "01-09-2026", text: "Migrated Dossier data ingestion in InfobloxCloudDataConnector to the Log Ingestion API (DCE/DCR) and updated the Data Connector UI page.", contentTypes: ["Data Connector"] },
      { version: "3.1.1", date: "26-08-2026", text: "Protected Infoblox API keys using secure workflow parameters and secured HTTP action inputs and outputs.", contentTypes: [] },
      { version: "3.1.0", date: "17-07-2026", text: "Updated playbooks, parsers, workbooks and analytic rule from SOC insight v1 to Infoblox for IQ for Threat Defense (SOC insight v2).", contentTypes: ["Analytic Rule","Playbook","Workbook","Parser"] },
      { version: "3.0.2", date: "19-06-2025", text: "Added flags for Asset, Indicator, Event and Comment in InfobloxSOCGetInsightDetails playbook. Updated Workbook, Parser and Analytic rule.", contentTypes: ["Analytic Rule","Playbook","Workbook","Parser"] },
      { version: "3.0.2", date: "19-06-2025", text: "Migrated checkpoint from file share to azure tables.", contentTypes: [] },
      { version: "3.0.1", date: "07-11-2024", text: "Bug fix in Infoblox_Workbook Workbook", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "15-07-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Infoblox Cloud Data Connector",
    entries: [
      { version: "3.0.5", date: "06-01-2025", text: "Removed Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "12-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "30-04-2024", text: "Updated package for parser issue fix while reinstall", contentTypes: ["Parser"] },
      { version: "3.0.2", date: "05-03-2024", text: "Updated InfobloxCDC parser to manually parse with extract() rather than dynamically due to slowness", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "11-09-2023", text: "Addition of new Infoblox Cloud Data Connector AMA Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "01-08-2023", text: "Updated Infoblox logo, Analytic Rules Optimization updates. 5 new rules,Playbooks 11 new playbooks", contentTypes: ["Analytic Rule","Playbook"] },
      { version: "2.0.10", date: "01-06-2023", text: "Bug fixes, Documentation updates", contentTypes: [] },
      { version: "1.0.0", date: "01-04-2021", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Infoblox NIOS",
    entries: [
      { version: "3.2.2", date: "01-11-2026", text: "Added Microsoft Defender XDR Custom Detections and Workbook migration support.", contentTypes: ["Workbook"] },
      { version: "3.0.5", date: "07-10-2025", text: "Expanded exclusion lists in Infoblox_allotherdhcpdTypes and Infoblox_dhcpother parsers to filter additional log types.", contentTypes: ["Parser"] },
      { version: "3.0.4", date: "17-12-2024", text: "Removed Deprecated Data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "01-08-2024", text: "Update Parser as part of Syslog migration", contentTypes: ["Parser"] },
      { version: "3.0.2", date: "16-08-2023", text: "Updated the solution to include a default value for watchlist1-id", contentTypes: [] },
      { version: "3.0.1", date: "24-07-2023", text: "Updated ApiVersion for Watchlist", contentTypes: [] },
      { version: "3.0.0", date: "11-07-2023", text: "Updated support information for this solution", contentTypes: [] },
    ],
  },
  {
    name: "Infoblox SOC Insights",
    entries: [
      { version: "3.1.0", date: "07-09-2026", text: "Data Connector via Codeless Connector Framework added", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "28-06-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "03-05-2024", text: "Repackaged for parser issue fix on reinstall", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "04-03-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Integration for Atlassian Beacon",
    entries: [
      { version: "3.0.3", date: "04-03-2024", text: "Updated title to comply with Atlassian", contentTypes: [] },
      { version: "3.0.2", date: "23-01-2024", text: "Replaced Atlassian Beacon Logo with Official Azure Sentinel Logo", contentTypes: [] },
      { version: "3.0.1", date: "04-12-2023", text: "Atlassian Beacon Payload update in Integration", contentTypes: [] },
      { version: "3.0.0", date: "24-10-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Intel471",
    entries: [
      { version: "3.2.2", date: "30-11-2026", text: "Added Playbook 'Intel 471 Credential Intelligence to Sentinel' (v1.0): ingests compromised credentials from Verity 471 into the Intel471Credentials_CL table. Grant the logic app the Monitoring Metrics Publisher role on the data collection rule; plaintext passwords are stored only if StorePlaintextPasswords is enabled.", contentTypes: ["Playbook"] },
      { version: "3.2.2", date: "30-11-2026", text: "Updated Playbook 'Intel 471 Malware Intelligence to Sentinel' to v3.2: on Verity, bulletproof hosting indicators are now ingested alongside malware, YARA indicators are labelled yara, and cursor handling is more robust.", contentTypes: ["Playbook"] },
      { version: "3.0.2", date: "23-10-2026", text: "Corrected the marketplace Offer ID in the solution package so the Microsoft Sentinel content hub recognises updates to the published Intel 471 offer. Updated Playbook 'Intel 471 Malware Intelligence to Sentinel' to v3.1: it now reports solution version 3.0.2 in the User-Agent header sent to the Intel 471 API. No functional change to hunting queries or playbook logic.", contentTypes: ["Hunting Query","Playbook"] },
      { version: "3.0.1", date: "28-08-2026", text: "Added 25 Hunting Queries.", contentTypes: ["Hunting Query"] },
      { version: "3.0.1", date: "28-08-2026", text: "Updated Playbook 'Intel 471 Malware Intelligence to Sentinel' to v3.0: Key Vault secret names can now be supplied at deployment, and Blob storage now authenticates with the logic app's managed identity - grant it the Storage Blob Data Contributor role or every run fails.", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "02-12-2025", text: "Added the Verity 471 backend alongside Titan, and switched indicator ingestion to the Threat Intelligence Upload Indicators API.", contentTypes: [] },
    ],
  },
  {
    name: "IONIX",
    entries: [
      { version: "3.1.0", date: "16-02-2026", text: "Added new CCF RestApiPoller data connector (recommended). Automatic daily polling from IONIX API. Old push connector marked as deprecated - will be removed June 2026. Updated workbook and analytics rule with id_s deduplication.", contentTypes: ["Data Connector","Workbook"] },
      { version: "3.0.0", date: "20-09-2023", text: "A UI-only update as part of a re-branding from \"Cyberpion\" to \"IONIX\" (no change to core functionality) \\|v1.0.1", contentTypes: [] },
    ],
  },
  {
    name: "IoT/OT Threat Monitoring with Defender for IoT",
    alias: "IoTOTThreatMonitoringwithDefenderforIoT",
    entries: [
      { version: "3.2.2", date: "25-10-2026", text: "Added Defender XDR Custom Detections and XDR Workbooks for Sentinel to Defender XDR migration.", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "29-01-2025", text: "Corrected Entity Mappings structure of Analytic Rules", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "10-01-2025", text: "Reverted Entity Mappings of Analytic Rules to earlier version", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "30-11-2023", text: "Added new Entity Mapping to Analytic Rules", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "IPinfo",
    entries: [
      { version: "3.0.5", date: "21-03-2026", text: "Modified zip files to resolve dependency issues", contentTypes: [] },
      { version: "3.0.4", date: "13-03-2026", text: "Updated zip files for all connectors to fix the folder structure", contentTypes: [] },
      { version: "3.0.3", date: "03-03-2026", text: "Added 3 New Data Connectors i.e. Core, Plus and Residential Proxy", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "03-02-2026", text: "Update Data Connector and packaging refresh to resolve Marketplace validation issues", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "19-08-2024", text: "IPinfo New Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "10-07-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "ISC Bind",
    entries: [
      { version: "3.0.2", date: "27-12-2024", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "24-07-2024", text: "Deprecated Data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "09-10-2023", text: "Corrected the links in the solution", contentTypes: [] },
    ],
  },
  {
    name: "Island",
    entries: [
      { version: "3.2.0", date: "05-04-2026", text: "Reverted V1 connector names and descriptions to original. Updated V2 connector title, description, prerequisites, and configuration text. Removed placeholder URL from V2 connector.", contentTypes: [] },
      { version: "3.1.0", date: "16-02-2026", text: "Added Island V2 CCP Data Connector with DCR-based ingestion for user events, admin events, and system events. Marked V1 connectors as legacy.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "28-07-2023", text: "Added API Url field to Data Connectors so all regions can be supported", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Ivanti Unified Endpoint Management",
    entries: [
      { version: "3.0.1", date: "27-12-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "24-07-2024", text: "Deprecated Data Connectors", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Jamf Protect",
    entries: [
      { version: "3.3.0", date: "02-09-2025", text: "Adding support for newly added event types in Telemetry, TCC_MODIFY,NETWORK_CONNECT, PTY_GRANT, PTY_CLOSE and some enhancements to mount and process object mapping.", contentTypes: [] },
      { version: "3.2.4", date: "27-03-2025", text: "Resolving issues related to the new Push Connector and the DCE/DCRs. Removing support for Telemetry Legacy in this newer Push Connector. Removing Hunting Queries as they were not relevant anymore. Updated Analytic Rules and Workbooks to work with the updated parsers, the single parser got split up to be more useful to customers that only use certain features.", contentTypes: ["Analytic Rule","Hunting Query","Workbook","Parser"] },
      { version: "3.2.1", date: "24-02-2025", text: "Adding support for the newly released gatekeeper_user_override event and removing totalRetentionInDays from the Push Connector.", contentTypes: [] },
      { version: "3.2.0", date: "04-02-2025", text: "Added new CCP Data Connector to the Solution.", contentTypes: ["Data Connector"] },
      { version: "3.1.1", date: "30-04-2024", text: "Repackaged for parser issue fix while reinstall.", contentTypes: ["Parser"] },
      { version: "3.1.0", date: "12-01-2024", text: "Improved data normalization in the parser JamfProtect, ParentProcess is better mapped now, productVersion has been added and more. Added new macOS Hunting Queries including recent malware IOCs.", contentTypes: ["Hunting Query","Parser"] },
      { version: "3.0.1", date: "05-12-2023", text: "Minor tweak to parser related to signerType", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "20-10-2023", text: "Added Parser for parsing jamfprotect_CL raw logs.", contentTypes: ["Parser"] },
      { version: "2.1.1", date: "03-03-2023", text: "Updating Analytic Rules to include MITRE Tactics and Techniques.", contentTypes: ["Analytic Rule"] },
      { version: "2.1.0", date: "10-02-2023", text: "Added Data Connector for monitoring logs", contentTypes: ["Data Connector"] },
      { version: "2.0.0", date: "12-10-2022", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "JBoss",
    entries: [
      { version: "3.0.1", date: "31-12-2024", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "13-08-2024", text: "Deprecating data connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Joe Sandbox",
    alias: "JoeSandbox",
    entries: [
      { version: "3.0.2", date: "10-06-2026", text: "Fix sample queries to poinnt to the right tables.", contentTypes: [] },
      { version: "3.0.1", date: "24-04-2026", text: "Fix Azure templates.", contentTypes: [] },
      { version: "3.0.0", date: "13-02-2026", text: "Initial Solution Release.", contentTypes: [] },
      { version: "3.0.0", date: "13-02-2026", text: "Removed Manual Deployment Steps.", contentTypes: [] },
    ],
  },
  {
    name: "Juniper IDP",
    alias: "JuniperIDP",
    entries: [
      { version: "3.0.1", date: "31-12-2024", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "13-08-2024", text: "Deprecating data connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Juniper SRX",
    entries: [
      { version: "3.0.2", date: "18-12-2024", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "19-07-2024", text: "Deprecated Data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "29-08-2023", text: "Modified the Parser to process Zone Details", contentTypes: ["Parser"] },
    ],
  },
  {
    name: "Keeper Security",
    entries: [
      { version: "3.0.1", date: "25-07-2025", text: "Added new Analytic Rules and Workbook", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.0", date: "11-06-2025", text: "Initial Solution Release with KeeperSecurity Data Connector CCP.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "KELA Brand Control",
    alias: "KELABrandControl",
    entries: [
      { version: "3.0.1", date: "17-12-2026", text: "Updated publisherId and offerId to match Partner Center.", contentTypes: [] },
      { version: "3.0.0", date: "07-10-2026", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "KELA Identity Guard",
    alias: "KELAIdentityGuard",
    entries: [
      { version: "3.0.0", date: "07-10-2026", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "KELA Monitor",
    alias: "KELAMonitor",
    entries: [
      { version: "3.0.0", date: "07-10-2026", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "KnowBe4 Defend",
    entries: [
      { version: "3.0.0", date: "05-02-2026", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "KQL Training",
    entries: [
      { version: "3.0.1", date: "28-11-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID & MS 365 Defender to MS Defender XDR", contentTypes: [] },
    ],
  },
  {
    name: "LastPass",
    entries: [
      { version: "3.0.0", date: "07-11-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID.", contentTypes: [] },
    ],
  },
  {
    name: "Legacy IOC based Threat Protection",
    entries: [
      { version: "3.2.2", date: "02-11-2026", text: "Repackaged Legacy IOC based Threat Protection solution to version 3.2.2 via V3.1 packager.", contentTypes: [] },
      { version: "3.0.5", date: "03-06-2024", text: "Added missing AMA Data Connector reference in Hunting Query", contentTypes: ["Hunting Query","Data Connector"] },
      { version: "3.0.4", date: "22-02-2024", text: "Tagged for dependent solutions for deployment", contentTypes: [] },
      { version: "3.0.3", date: "19-12-2023", text: "Corrected typo mistake *Microsoft Windows DNS* to *Windows Server DNS*", contentTypes: [] },
      { version: "3.0.2", date: "12-12-2023", text: "Removed deprecated Analytical Rules", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "07-11-2023", text: "Changes for rebranding from Azure Active Directory to Microsoft Entra ID & Microsoft 365 Defender to Microsoft Defender XDR", contentTypes: [] },
      { version: "3.0.0", date: "19-05-2023", text: "Deprecating outdated IOC Based Analytic Rules", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "Locate Risk",
    alias: "LocateRisk",
    entries: [
      { version: "3.2.2", date: "18-12-2026", text: "Initial release: CCF Push connector for LocateRisk EASM findings (LocateRiskFindings_CL), parser LocateRiskFindings, workbook LocateRisk External Attack Surface, three analytics rules and two hunting queries.", contentTypes: ["Hunting Query","Workbook","Parser"] },
    ],
  },
  {
    name: "Lookout",
    entries: [
      { version: "3.0.7", date: "02-12-2026", text: "Mapped analytic rules, hunting query and workbooks to the CCF connector (LookoutStreaming_Definition) and fixed connector metadata. Rewrote the V2 analytic rules against the MRA v2 API and added a connector health rule, corrected parser, DCR and workbook field paths, added LookoutMtdV2_CL column descriptions, and consolidated packaging; reconnect the connector after updating to apply the new DCR.", contentTypes: ["Analytic Rule","Hunting Query","Workbook","Parser"] },
      { version: "3.0.6", date: "25-06-2026", text: "Cursor timeout fix: Changed CCF pagingType from PersistentToken to NextPageToken. The persistent oid cursor expired server-side after ~24 hours causing the connector to silently stop ingesting. NextPageToken scopes the last_oid cursor to within-cycle pagination only; between cycles the CCF uses start_time time-window advancement, eliminating cross-cycle cursor staleness. DCR field path fixes: corrected threat.id → threat.guid, threat.action → threat.details.response, device.email_address → device.info.email, smishing_alert.id → smishing_alert.guid in DCR transformKql, LookoutEvents parser, and LookoutEvents.json workbook. Removed logResponseContent: true from PollingConfig.", contentTypes: ["Workbook","Parser"] },
      { version: "3.0.5", date: "01-06-2026", text: "Streaming CCF data-loss fix: Lookout Mobile Risk API v2 returns the unique event identifier in the top-level oid field, not id. The DCR streamDeclarations did not declare oid, so the identifier was silently dropped on ingest, leaving LookoutMtdV2_CL.id empty for every record and breaking EventId-based correlation in analytic rules, hunting queries, and workbooks. Added oid to the DCR streamDeclarations and to the LookoutMtdV2_CL custom table schema, updated the DCR transformKql to populate id = coalesce(tostring(id), tostring(oid)), and updated the LookoutEvents parser EventId projection to the same coalesce so existing detections continue to work unchanged. Branding fix: Workbooks/WorkbooksMetadata.json — Azure Sentinel Solution → Microsoft Sentinel Solution for LookoutEventsV2. Analytic rules / workbooks: updated to use LookoutAPI connector with LookoutEvents data type. Streaming connector upgraded to RestApiPoller. Threat detection rule (LookoutThreatEventV2) now filters to ThreatStatus in (\"OPEN\", \"ACTIVE\") and ThreatAction == \"DETECTED\" to suppress alerts on already-remediated incidents. Packaging: regenerated with the supported V3 tool; package version aligned across all components.", contentTypes: ["Analytic Rule","Hunting Query","Workbook","Parser"] },
      { version: "3.0.4", date: "24-04-2026", text: "Fixed APIKey bracket escaping in mainTemplate.json: changed [[parameters('applicationKey')]] to [[parameters('applicationKey')] to prevent ARM expression evaluation error (expected token 'EndOfData' and actual 'RightSquareBracket') when Sentinel instantiates the ResourcesDataConnector template.", contentTypes: [] },
      { version: "3.0.3", date: "23-04-2026", text: "Version bump for certification resubmission. Fixed workspace-location parameter defaultValue to use [resourceGroup().location] ARM expression.", contentTypes: [] },
      { version: "3.0.2", date: "11-03-2026", text: "Updated lastPublishDate across solution metadata and package to 2026-03-11. Cleaned up stale v4.0.0 branches. Resubmission for certification after resolving link discrepancy flagged in Best Practice Test 300.4.1.1. Fixed product branding: updated \"Azure Sentinel\" to \"Microsoft Sentinel\" in workbook descriptions. Fixed DCR transform query error: undefined symbol detections corrected to smishing_alert.detections. Aligned data connector version from 1.0.0 to 3.0.2 for consistent version tracking across all solution components. Updated all template version references from 3.0.1 to 3.0.2 in package. Added Parsers and Notebooks steps to the install wizard (createUiDefinition.json) for improved discoverability during solution deployment.", contentTypes: ["Data Connector","Workbook","Parser"] },
      { version: "3.0.1", date: "18-12-2025", text: "Parser v3.1.0 with support for Streaming/Polling/REST API field structures. Enhanced workbooks and dashboards. Analytic Rules updated with MITRE ATT&CK mobile tactics. Added Jupyter Notebooks for threat hunting: Mobile Malware, Smishing, Device Compliance, and Audit/Insider Threat analysis.", contentTypes: ["Analytic Rule","Workbook","Parser"] },
      { version: "3.0.0", date: "07-11-2025", text: "New CCF Connector added to Solution - *Lookout Mobile Threat Detection Connector*.", contentTypes: [] },
    ],
  },
  {
    name: "Lookout Cloud Security Platform for Microsoft Sentinel",
    entries: [
      { version: "3.0.0", date: "05-09-2024", text: "Updated the python runtime version to 3.11", contentTypes: [] },
      { version: "2.0.0", date: "20-02-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Lumen Defender Threat Feed",
    entries: [
      { version: "3.2.0", date: "02-03-2026", text: "Deprecated and removed V1.1 Connector. Update V2 data connector for API v3 compatibility: added QUEUED status handling, improved confidence value type conversion for string/integer support, and reordered response handling for new pagination behavior", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "23-10-2025", text: "Update data connector to utilize more frequent TI object updates and improvements to Workbook", contentTypes: ["Data Connector","Workbook"] },
      { version: "3.0.0", date: "09-12-2025", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Lumu Defender",
    entries: [
      { version: "3.0.0", date: "07-12-2026", text: "Initial solution release", contentTypes: [] },
    ],
  },
  {
    name: "MailGuard 365",
    entries: [
      { version: "3.0.1", date: "14-09-2026", text: "Migrated data connector from the deprecated HTTP Data Collector API to the Azure Monitor Logs Ingestion API (Codeless Connector Framework Push pattern). Data now lands in the MG365ThreatData_CL table via a Data Collection Rule; the legacy MailGuard365_Threats_CL table is no longer written to. Updated workbook and hunting queries to the new schema.", contentTypes: ["Hunting Query","Data Connector","Workbook"] },
      { version: "3.0.0", date: "31-08-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "MailRisk",
    entries: [
      { version: "3.0.0", date: "13-02-2026", text: "Migrate connector to CCF", contentTypes: [] },
      { version: "3.0.0", date: "13-02-2026", text: "Fix wrong syntax on extracting parameters in mainTemplate.json", contentTypes: [] },
    ],
  },
  {
    name: "Malanta Pre-Attack Intelligence & Prevention",
    entries: [
      { version: "3.2.2", date: "26-11-2026", text: "Initial solution release: indicators through Microsoft Sentinel's built-in Threat Intelligence - TAXII data connector from Malanta's TAXII 2.1 server; 8 Parsers, 8 Analytic Rules, 6 Hunting Queries, 1 Workbook, 1 Watchlist and 3 Playbooks (incident enrichment, on-demand lookup of a domain or IP, preventive response with Microsoft Defender for Endpoint).", contentTypes: ["Analytic Rule","Hunting Query","Data Connector","Playbook","Workbook","Parser"] },
    ],
  },
  {
    name: "Malware Protection Essentials",
    entries: [
      { version: "3.2.2", date: "21-10-2026", text: "Added XDR Detections (Defender XDR Custom Detections) and XDR Workbook converted from the Analytic Rules and Workbook; updated Workbook to use the ASIM process parser", contentTypes: ["Analytic Rule","Workbook","Parser"] },
      { version: "3.0.1", date: "18-10-2024", text: "Analytical Rule [Process Creation with Suspicious CommandLine Arguments]", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "21-12-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "MarkLogic Audit",
    alias: "MarkLogicAudit",
    entries: [
      { version: "3.0.1", date: "02-01-2025", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "12-08-2024", text: "Deprecating data connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Maturity Model for Event Log Management (M-2131)",
    alias: "MaturityModelForEventLogManagementM2131",
    entries: [
      { version: "3.2.2", date: "22-10-2026", text: "Added Defender XDR Custom Detections and Defender Workbook for Maturity Model for Event Log Management (M-21-31)", contentTypes: ["Workbook"] },
      { version: "3.0.3", date: "26-09-2025", text: "Updated the broken metrics in the workbook", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "31-01-2024", text: "Updated the solution to fix Analytic Rules deployment issue", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "09-11-2023", text: "Changes for rebranding from Azure Active Directory Identity Protection to Microsoft Entra ID Protection", contentTypes: [] },
      { version: "3.0.0", date: "20-07-2023", text: "Updated Workbook template to remove unused variables.", contentTypes: ["Workbook"] },
    ],
  },
  {
    name: "McAfee ePolicy Orchestrator",
    entries: [
      { version: "3.0.2", date: "18-12-2024", text: "Removed Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "24-07-2024", text: "Deprecated data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "16-07-2024", text: "Updated Data Connector Description", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "McAfee Network Security Platform",
    entries: [
      { version: "3.0.1", date: "27-12-2024", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "23-07-2024", text: "Deprecated Data connectors", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Menlo Security",
    alias: "MenloSecurity",
    entries: [
      { version: "3.0.0", date: "13-10-2026", text: "Initial solution release. Adds the Menlo Security data connector, which ingests Audit, Bandwidth, and Web proxy logs into the MenloAudit_CL, MenloBandwidth_CL, and MenloWeb_CL custom Log Analytics tables via three timer-triggered Azure Functions and the Azure Monitor Logs Ingestion API (DCE/DCR).", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "mesh Stack",
    alias: "meshStack",
    entries: [
      { version: "3.0.1", date: "10-04-2026", text: "Updated publisherId in solution metadata to address best practice validation", contentTypes: [] },
      { version: "3.0.0", date: "15-12-2025", text: "Initial release", contentTypes: [] },
    ],
  },
  {
    name: "Microsoft 365",
    entries: [
      { version: "3.2.2", date: "25-10-2026", text: "Added Defender XDR Custom Detections and XDR Workbooks for Sentinel to Defender XDR migration.", contentTypes: ["Workbook"] },
      { version: "3.0.5", date: "04-02-2025", text: "Updated Analytic Rule MailItemsAccessedTimeSeries.yaml", contentTypes: ["Analytic Rule"] },
      { version: "3.0.4", date: "27-08-2024", text: "Updated Analytic Rule for Same names", contentTypes: ["Analytic Rule"] },
      { version: "3.0.3", date: "12-06-2024", text: "Updated Analytic Rule for Bug Fixes ExternalUserAddedRemovedInTeams.yaml", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "09-05-2024", text: "Updated Analytic Rule to get expected result and Entity Mapping exchange_auditlogdisabled.yaml and fixed typo description in Analytic Rules ExternalUserAddedRemovedInTeams.yaml", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "04-01-2024", text: "Updated Analytic Rules, Hunting Queries and Workbook for Bug Fixes", contentTypes: ["Analytic Rule","Hunting Query","Workbook"] },
      { version: "3.0.0", date: "08-08-2023", text: "Renamed Data Connector in the solution to Microsoft 365 (formerly, Office 365) so that the naming aligns in Content Hub and Data Connector gallery.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "08-08-2023", text: "Updated Hunting Queries to have descriptions that meet the 255 characters limit.", contentTypes: ["Hunting Query"] },
    ],
  },
  {
    name: "Microsoft 365 Assets",
    entries: [
      { version: "3.0.0", date: "20-06-2025", text: "Releasing a new Microsoft 365 Asset connector solution in Content Hub and Data Connector gallery.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Microsoft 365 Audit General and DLP",
    entries: [
      { version: "3.0.0", date: "20-04-2026", text: "Initial release with Microsoft 365 Audit.General and Audit.DLP data connectors using Codeless Connector Framework.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Microsoft Active Directory Tier Model",
    entries: [
      { version: "3.2.2", date: "09-11-2026", text: "Added 19 Defender XDR Custom Detections (*TM001*–*TM019*) and repackaged Solution with V3.1.", contentTypes: [] },
      { version: "3.0.0", date: "14-07-2026", text: "Initial solution release", contentTypes: [] },
    ],
  },
  {
    name: "Microsoft Business Applications",
    entries: [
      { version: "3.2.7", date: "15-12-2026", text: "Enhanced the Dataverse Audit Logging Disabled analytics rule to support opt-in detection of explicit Log Access disable events, while preserving existing detection behavior and configurations.", contentTypes: [] },
      { version: "3.2.6", date: "26-11-2026", text: "Improved Dataverse audit-disable detection to cover organization-level audit disable events", contentTypes: [] },
      { version: "3.2.5", date: "26-10-2026", text: "Restored Power Automate, Dataverse, and Power Platform Admin CCF Data Connectors and repackaged the solution.", contentTypes: ["Data Connector"] },
      { version: "3.2.4", date: "25-10-2026", text: "Migrated Analytic Rules to Defender XDR Custom Detection format and added XDR Workbooks.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.2.3", date: "23-02-2026", text: "Updated Dataverse - Activity after failed logons hunting query to use valid Enterprise technique", contentTypes: ["Hunting Query"] },
      { version: "3.2.2", date: "22-04-2025", text: "Updated solution description.", contentTypes: [] },
      { version: "3.2.1", date: "11-04-2025", text: "Move solution and content to GA.Minor analytic rule update.", contentTypes: ["Analytic Rule"] },
      { version: "3.2.0", date: "15-11-2024", text: "Renamed solution from Power Platform to Microsoft Business Applications.Merge Dynamics 365 CE Apps and Dynamics 365 Finance & Operations into a unified solution.New analytics rules, playbooks and hunting queries.Replace Dynamics 365 Finance and Operations function app using Codeless Connector.Retire PPInventory function app.", contentTypes: ["Hunting Query","Playbook"] },
      { version: "3.1.3", date: "12-07-2024", text: "Removal of Power Apps, Power Platform Connectors, Power Platform DLP data connectors. Associated logs are now ingested via Power Platform Admin Activity data connector.Update of analytics rules to utilize PowerPlatfromAdminActivity table.Update data connectors DCR properties.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Microsoft Copilot",
    entries: [
      { version: "3.2.2", date: "11-04-2026", text: "Added 4 disabled Defender XDR Custom Detections and 1 Defender XDR Workbook (MicrosoftCopilotActivityMonitoring.json) alongside the existing Analytic Rules and Workbook, updated the Sentinel and Defender XDR Workbooks (MicrosoftCopilotActivityMonitoring.json) with {TimeRange:start} .. {TimeRange:end}, empty-table resilient parameter fallbacks (datatable(Value:string, Label:string)[\"*\", \"All\"]), and dynamic([{Param}]) filter bindings, and updated the solution package to 3.2.2.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.2", date: "02-04-2026", text: "Update Solution and Connector Descriptions.", contentTypes: [] },
      { version: "3.0.2", date: "02-04-2026", text: "Added a Analytic rules, Hunting Queries and Workbook for Microsoft Copilot Activity Monitoring and detection.", contentTypes: ["Analytic Rule","Hunting Query","Workbook"] },
      { version: "3.0.2", date: "02-04-2026", text: "Solution push to GA.", contentTypes: [] },
      { version: "3.0.1", date: "12-12-2025", text: "Update copilot table name from LLMActivity to CopilotActivity.", contentTypes: [] },
      { version: "3.0.0", date: "10-09-2025", text: "Releasing a new Microsoft Copilot connector solution in Content Hub and Data Connector gallery.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Microsoft Defender for Cloud",
    entries: [
      { version: "3.2.2", date: "09-12-2026", text: "Added 3 Defender Native Workbooks (ArcMulticloudInventory.json, DefenderCSPM.json, Log4jVulnerability.json) under XDR Workbooks/ and updated the solution package to 3.2.2.", contentTypes: ["Workbook"] },
      { version: "3.2.1", date: "15-10-2026", text: "Added 1 disabled Defender XDR Custom Detection (CoreBackupDeletionwithSecurityAlert.yaml) alongside the existing Sentinel Analytic Rule and updated the solution package to 3.2.1.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.3", date: "06-12-2025", text: "Moved MicrosoftDefenderForCloudTenantBased's Data Connector from public preview to Global Availability", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "15-04-2024", text: "Updated Data Connector MicrosoftDefenderForCloudTenantBased's kind as GenericUI", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "03-04-2024", text: "Corrected the standard tier in Data Connector and Updated MicrosoftDefenderForCloudTenantBased.json to support FFX", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "08-11-2023", text: "New Data Connector included", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Microsoft Defender for Cloud Apps",
    entries: [
      { version: "3.2.2", date: "25-10-2026", text: "Added Defender XDR Custom Detections and XDR Workbooks for Microsoft Defender for Cloud Apps migration, and repackaged the V3.1 solution.", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "07-04-2025", text: "Updated ConnectivityCriteria Type in Data Connector.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Microsoft Defender for Endpoint",
    alias: "MicrosoftDefenderForEndpoint",
    entries: [
      { version: "3.2.1", date: "15-10-2026", text: "Added 1 disabled Defender XDR Custom Detection (AquaBlizzardAVHits.yaml) alongside the existing Sentinel Analytic Rule and updated the solution package to 3.2.1.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.7", date: "29-07-2026", text: "Updated the AquaBlizzardAVHits analytic rule by correcting the HostName entity mapping from 'Name' to 'Host' and splitting the long KQL line for readability, removed redundant legacy extend statements from the MDE_Process-IOCs and MDE_Usage hunting queries. Fixed the Deploy to Azure Gov button URLs across playbook READMEs by changing the badge from deploytoazuregovbutton to deploytoazuregovernbutton.", contentTypes: ["Analytic Rule","Hunting Query","Playbook"] },
      { version: "3.0.6", date: "24-09-2025", text: "Updated MDE Playbooks Instructions to use Microsoft Graph SDK", contentTypes: ["Playbook"] },
      { version: "3.0.5", date: "06-08-2025", text: "Updated MDE Playbooks with newer logic", contentTypes: ["Playbook"] },
      { version: "3.0.4", date: "07-04-2025", text: "Updated ConnectivityCriteria Type in Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "26-07-2024", text: "Updated Analytical Rule for missing TTP", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "08-07-2024", text: "Corrected UI changes in Playbook's metadata", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "24-11-2023", text: "Entities has been mapped for Playbooks", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "17-07-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Microsoft Defender For Identity",
    entries: [
      { version: "3.0.0", date: "08-03-2026", text: "Updated ConnectivityCriteria Type in Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "08-03-2026", text: "Fixed Broken Release Notes URL Reference.", contentTypes: [] },
    ],
  },
  {
    name: "Microsoft Defender for Office 365",
    entries: [
      { version: "3.2.2", date: "16-10-2026", text: "Fixed the investigation XDR Workbook display name.", contentTypes: ["Workbook"] },
      { version: "3.2.1", date: "15-10-2026", text: "Fixed selection filters, queries and labels in XDR Workbooks.", contentTypes: ["Workbook"] },
      { version: "3.2.0", date: "15-10-2026", text: "Added the investigation XDR Workbook and native Defender Detections and Insights XDR Workbook, preserving the existing Sentinel workbook, connector and playbooks.", contentTypes: ["Playbook","Workbook"] },
      { version: "3.0.3", date: "07-04-2025", text: "Updated ConnectivityCriteria Type in Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "24-04-2024", text: "Updated link for Custom Connector redirection in playbooks", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "29-09-2023", text: "1 new Playbook added to the solution", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "11-07-2023", text: "4 new Playbooks added to the solution", contentTypes: ["Playbook"] },
    ],
  },
  {
    name: "Microsoft Defender Threat Intelligence",
    entries: [
      { version: "3.2.2", date: "25-10-2026", text: "Added Defender XDR Workbook for Microsoft Defender Threat Intelligence migration and repackaged the V3.1 solution.", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "20-09-2025", text: "Updated Playbooks to use managde identity for authentication.", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "01-12-2024", text: "Added Playbooks for enhanced solution workflows.", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "11-11-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID.", contentTypes: [] },
    ],
  },
  {
    name: "Microsoft Defender XDR",
    entries: [
      { version: "3.2.5", date: "15-12-2026", text: "Corrected invalid tactic values in three Hunting Queries: Initial access to InitialAccess (Email bombing), Persistence written as a list item (Scheduled Task Creation), and removed the non-tactic Vulnerability (SAM Name Change CVE-2021-42278).", contentTypes: ["Hunting Query"] },
      { version: "3.2.4", date: "11-12-2026", text: "Added new Hunting Query DetectRemoteCodeExecutionViaWmiTasksAndServices.yaml and optimized KQL query performance in Analytic Rule RareProcessAsService.yaml.", contentTypes: ["Analytic Rule","Hunting Query"] },
      { version: "3.2.3", date: "09-12-2026", text: "Replaced retired URLhaus IOC feed URLs in Hunting Queries, fixed registry key path in Analytic Rule and Hunting Query MosaicLoader.yaml, aligned instanceId with contentId in XDR Workbooks, and fixed typos in Analytic Rule and Hunting Queries names and descriptions.", contentTypes: ["Analytic Rule","Hunting Query","Workbook"] },
      { version: "3.2.2", date: "15-10-2026", text: "Fixed queries, time filters and charts in XDR Workbooks.", contentTypes: ["Workbook"] },
      { version: "3.2.1", date: "15-10-2026", text: "Added 3 XDR Workbooks alongside the existing Sentinel workbooks.", contentTypes: ["Workbook"] },
      { version: "3.0.18", date: "03-09-2026", text: "Added 57 new Hunting Queries for Microsoft Defender for Office 365 email and collaboration protection. Updated the Workbook Microsoft Defender for Office 365 Detections and Insights to version 4.0.0, adding Microsoft Teams collaboration and file malware coverage, and additional Advanced Hunting data types.", contentTypes: ["Hunting Query","Workbook"] },
      { version: "3.0.17", date: "12-08-2026", text: "Updated Analytic Rule AnomalousVoulmeOfFileDeletion.yaml to add AzureActiveDirectory connector with SigninLogs data type. Fixed deploy button URLs in Playbook AttackSimulatorTrainingNonReporters readme to include the correct 'master' branch path.", contentTypes: ["Analytic Rule","Playbook"] },
      { version: "3.0.16", date: "12-08-2026", text: "Updated KQL projection ordering in the Unusual Volume of file deletion by users analytic rules and hunting queries", contentTypes: ["Analytic Rule","Hunting Query"] },
      { version: "3.0.15", date: "22-06-2026", text: "Refactor OAuth and device-code phishing hunting queries to construct login.microsoftonline.com and login.microsoftonline.us URLs via strcat() (resolves ARM-TTK 'DeploymentTemplate Must Not Contain Hardcoded Uri'); remove empty groupByAlertDetails/groupByCustomDetails arrays from PossibleWebpBufferOverflow analytic rule (resolves ARM-TTK 'Template Should Not Contain Blanks'). Updated Microsoft Defender XDR to Product Name filter in Data Connector queries. Added new Hunting Queries Hunt for RMM tool execution following Teams messages, Hunt for alerts correlated with Teams messages and Identify acting user for reported phish. Also updated Hunting Query Punycode chars lookalike and corrected the incorrect mapping of dataTypes: EmailEvents with connectorId: OfficeATP across multiple Hunting Queries.", contentTypes: ["Analytic Rule","Hunting Query","Data Connector"] },
      { version: "3.0.14", date: "09-02-2026", text: "Added new Hunting Query Punycode chars lookalike domains.yaml.", contentTypes: ["Hunting Query"] },
      { version: "3.0.13", date: "22-01-2026", text: "Updated Defender XDR solution with new Hunting Queries.", contentTypes: ["Hunting Query"] },
      { version: "3.0.12", date: "07-04-2025", text: "Updated ConnectivityCriteria Type in Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.11", date: "16-12-2024", text: "Updated Analytic Rule LocalAdminGroupChanges.yaml.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.11", date: "16-12-2024", text: "Updated Workbook.", contentTypes: ["Workbook"] },
      { version: "3.0.10", date: "25-10-2024", text: "Added New Hunting Queries.", contentTypes: ["Hunting Query"] },
      { version: "3.0.9", date: "20-09-2024", text: "Added New Hunting Queries.", contentTypes: ["Hunting Query"] },
      { version: "3.0.8", date: "10-06-2024", text: "Added missing AMA Data Connector reference in Analytic rules.", contentTypes: ["Analytic Rule","Data Connector"] },
      { version: "3.0.7", date: "29-05-2024", text: "Updated Analytic Rule PossiblePhishingwithCSL&NetworkSession.yaml.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.6", date: "13-05-2024", text: "Updated queried to use Signinlogs table.", contentTypes: [] },
      { version: "3.0.5", date: "06-05-2024", text: "To correct erroneous entity mapping.", contentTypes: [] },
      { version: "3.0.4", date: "08-04-2024", text: "Added in FullName and IPAddress mappings where needed.", contentTypes: [] },
      { version: "3.0.3", date: "21-03-2024", text: "Increased Analytic rule coverage.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "04-12-2023", text: "Added UrlClickEvents datatype to the solution.", contentTypes: [] },
      { version: "3.0.1", date: "12-10-2023", text: "Solution name changed from Microsoft 365 Defender to Microsoft Defender XDR.", contentTypes: [] },
      { version: "3.0.0", date: "26-07-2023", text: "Updated Workbook template to remove unused variables.", contentTypes: ["Workbook"] },
    ],
  },
  {
    name: "Microsoft Entra ID",
    entries: [
      { version: "3.3.23", date: "30-11-2026", text: "Fixed Microsoft Graph validation errors in XDR Detections (NRT_AuthenticationMethodsChangedforVIPUsers.yaml and NewOnmicrosoftDomainAdded.yaml) by removing unsupported schedule lookback and replacing incomplete DNS entity mapping with DNSDomainName in customDetails, and updated 6 NRT_* XDR Detections to PT1H frequency where mv-apply or mv-expand is used.", contentTypes: [] },
      { version: "3.3.22", date: "26-11-2026", text: "Fixed case-sensitive guest matching in the External guest invitation followed by Microsoft Entra ID PowerShell signin Analytic Rule and its XDR Detection copy.", contentTypes: ["Analytic Rule"] },
      { version: "3.3.21", date: "18-11-2026", text: "Corrected the required data type of the Account Created and Deleted in Short Timeframe Analytic Rule and its XDR Detection copy from SigninLogs to AuditLogs. Corrected the XDR Detection schedule lookback property and MITRE subtechnique mappings.", contentTypes: ["Analytic Rule"] },
      { version: "3.3.20", date: "25-10-2026", text: "Added 74 Defender XDR Custom Detections and 2 Defender XDR Workbooks (AzureActiveDirectoryAuditLogs and AzureActiveDirectorySignins). Updated Analytic Rules metadata and Workbook (ConditionalAccessSISM, AzureActiveDirectoryAuditLogs, and AzureActiveDirectorySignins) parameters.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.3.19", date: "05-10-2026", text: "Fixed OAuth scope parsing for Suspicious application consent for offline access Analytic Rule.", contentTypes: ["Analytic Rule"] },
      { version: "3.3.18", date: "28-09-2026", text: "Updated the analytical rule configuration.", contentTypes: ["Analytic Rule"] },
      { version: "3.3.17", date: "06-09-2026", text: "Added EndUserConsentMailboxOfflineAccess Analytic Rule to detect end-user OAuth consent to an app requesting delegated mailbox scopes (Mail.Read/Mail.ReadWrite/Mail.Send/MailboxSettings.ReadWrite) together with offline_access (T1528 - illicit consent grant).", contentTypes: ["Analytic Rule"] },
      { version: "3.3.16", date: "06-08-2026", text: "Removed locale-dependent ResultDescription filtering from the Attempts to sign in to disabled accounts Analytic Rule while retaining ResultType 50057 matching.", contentTypes: ["Analytic Rule"] },
      { version: "3.3.15", date: "10-07-2026", text: "Updated SigninAttemptsByIPviaDisabledAccounts Analytic Rule to include the additional \"ResultDescription\" value: \"The user account is disabled.\"", contentTypes: ["Analytic Rule"] },
      { version: "3.3.14", date: "30-06-2026", text: "Updated BruteForceAgainstanEntraAuthenticatedWindowsDevice Analytic rule to add an explicit \"sort by TimeGenerated asc\" before building \"make_list\" arrays.", contentTypes: ["Analytic Rule"] },
      { version: "3.3.13", date: "22-06-2026", text: "Updated Description of AccountCreatedandDeletedinShortTimeframe Analytic Rule.", contentTypes: ["Analytic Rule"] },
      { version: "3.3.12", date: "28-04-2026", text: "Renamed analytic rule from BruteForceCloudPC to BruteForceAgainstEntraAuthenticatedWindowsDevice and updated name and description in Analytic Rule to reflect detection scope across all Entra-authenticated Windows devices (including Entra-joined, hybrid-joined, and Windows 365 Cloud PCs), resolving ambiguity around Cloud PC specificity", contentTypes: ["Analytic Rule"] },
      { version: "3.3.11", date: "13-04-2026", text: "Added Watchlist ConditionalAccessBenignStatusCodes and updated BypassCondAccessRule analytic rule", contentTypes: ["Analytic Rule"] },
      { version: "3.3.10", date: "12-04-2026", text: "Updated AccountCreatedandDeletedinShortTimeframe analytic rule to extend query period to 7 days, normalize UPN parsing, and use immutable UserId for improved detection accuracy and evasion resistance", contentTypes: ["Analytic Rule"] },
      { version: "3.3.9", date: "23-02-2026", text: "Updated Block-AADUser Incident trigger to fix the permissions for disable user block", contentTypes: [] },
      { version: "3.3.8", date: "06-02-2026", text: "Fixed Broken Links in Analytical Rule.", contentTypes: ["Analytic Rule"] },
      { version: "3.3.7", date: "20-01-2026", text: "Updated Revoke-AADSignInSessions Playbooks Instructions.", contentTypes: ["Playbook"] },
      { version: "3.3.7", date: "20-01-2026", text: "Add Conditional Access Insights Workbook for Microsoft Entra ID.", contentTypes: ["Workbook"] },
      { version: "3.3.6", date: "23-09-2025", text: "Updated Analytical Rule to fix the rule saving issue.", contentTypes: ["Analytic Rule"] },
      { version: "3.3.6", date: "23-09-2025", text: "Removed Preview Designation from Microsoft Entra ID Connector Data Types.", contentTypes: [] },
      { version: "3.3.5", date: "25-07-2025", text: "Updated Entra id Conditional Access (prefix) Analytical Rule", contentTypes: ["Analytic Rule"] },
      { version: "3.3.4", date: "10-07-2025", text: "Updated Analytical Rule NRT_UseraddedtoPrivilgedGroups.yaml and UseraddedtoPrivilgedGroups.yaml", contentTypes: ["Analytic Rule"] },
      { version: "3.3.3", date: "03-06-2025", text: "Updates to multiple Playbooks to improve documentation, streamline deployment instructions, and add links to detailed setup steps.", contentTypes: ["Playbook"] },
      { version: "3.3.2", date: "08-05-2025", text: "Removed the IP entity type and its associated field mappings (Address and IPAddress) in *DistribPassCrackAttempt.yaml* Analytic Rule.", contentTypes: ["Analytic Rule"] },
      { version: "3.3.1", date: "08-04-2025", text: "Updated Analytical Rule [Anomalous sign-in location by user account and authenticating application]", contentTypes: ["Analytic Rule"] },
      { version: "3.3.0", date: "28-01-2025", text: "Added new Analytic Rule AzureRBAC to the Solution.", contentTypes: ["Analytic Rule"] },
      { version: "3.2.10", date: "19-12-2024", text: "Updated Analytical Rule MFARejectedbyUser.yaml.", contentTypes: ["Analytic Rule"] },
      { version: "3.2.9", date: "27-08-2024", text: "Updated Analytical Rule for missing TTP.", contentTypes: ["Analytic Rule"] },
      { version: "3.2.8", date: "19-08-2024", text: "Exclude Result Reason \"RoleAssignmentExists\" from Analytic Rule [NRT PIM Elevation Request Rejected].", contentTypes: ["Analytic Rule"] },
      { version: "3.2.7", date: "12-06-2024", text: "Fixed the bugs from Analytic Rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.2.6", date: "06-06-2024", text: "Successful logon from IP and failure from a different IP fixes.", contentTypes: [] },
      { version: "3.2.5", date: "28-05-2024", text: "Updated Entity mappings and changed description in Analytic Rule.", contentTypes: ["Analytic Rule"] },
      { version: "3.2.4", date: "21-03-2024", text: "Used the make-series operator instead of Make_list.", contentTypes: [] },
      { version: "3.2.3", date: "13-03-2024", text: "Removed uses of BlastRadius from query section of Hunting Queries where it was used incorrectly.", contentTypes: ["Hunting Query"] },
      { version: "3.2.2", date: "13-03-2024", text: "Updated Analytic Rule ExplicitMFADeny.", contentTypes: ["Analytic Rule"] },
      { version: "3.2.1", date: "16-02-2024", text: "Fixed entity mapping of Analytic Rule NRT_NewAppOrServicePrincipalCredential.yaml.", contentTypes: ["Analytic Rule"] },
      { version: "3.2.0", date: "05-02-2024", text: "1 Analytic Rule added PossibleSignInfromAzureBackdoor NRT_NewAppOrServicePrincipalCredential.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.11", date: "17-01-2024", text: "1 Analytic Rule Fixed wrong capitalization for identifier ResourceId.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.10", date: "26-12-2023", text: "1 Analytic Rule Modified by adding \"GroupMembership\" instead of \"Admin\" condition for better extraction of admin accounts from the identity infotable.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.9", date: "28-11-2023", text: "2 Analytic Rules Modified by Adding Entity Mapping to (GuestAccountsAddedinAADGroupsOtherThanTheOnesSpecified.yaml) and Changed timerange of (SigninPasswordSpray.yaml) from 3d to 1d.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.8", date: "21-11-2023", text: "1 Analytic Rules Fixed issue that was causing multiple triggers for the same event.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.7", date: "06-11-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID.", contentTypes: [] },
      { version: "3.0.6", date: "30-10-2023", text: "1 Data Connector added back in the solution.", contentTypes: ["Data Connector"] },
      { version: "3.0.5", date: "19-10-2023", text: "1 Analytic Rules updated in the solution (PIMElevationRequestRejected).", contentTypes: ["Analytic Rule"] },
      { version: "3.0.4", date: "16-10-2023", text: "1 Analytic Rules got added in the solution (SuspiciousSignInFollowedByMFAModification), modified workbook query to fix duplicate locations for the query.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.3", date: "22-09-2023", text: "2 Analytic Rules updated in the solution (PIM Elevation Request Rejected),(NRT Authentication Methods Changed for VIP Users).", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "08-08-2023", text: "1 Analytic Rules updated in the solution (Credential added after admin consented to Application).", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "01-08-2023", text: "Added new Analytic Rule (New onmicrosoft domain added to tenant).", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "19-07-2023", text: "2 Analytic Rules updated in the solution (User Assigned Privileged Role,Successful logon from IP and failure from a different IP).", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "Microsoft Entra ID Assets",
    entries: [
      { version: "3.4.0", date: "20-07-2026", text: "Re-added EntraEligibleMembers table (Preview) now that backend ingestion is deployed to all regions", contentTypes: [] },
      { version: "3.3.1", date: "01-07-2026", text: "Removed EntraEligibleMembers table (Preview)", contentTypes: [] },
      { version: "3.3.0", date: "27-06-2026", text: "Added EntraEligibleMembers table", contentTypes: [] },
      { version: "3.1.0", date: "22-06-2026", text: "Added EntraSponsors and EntraOwners tables", contentTypes: [] },
      { version: "3.0.3", date: "30-04-2026", text: "Added Preview tag for EntraDevices and EntraOrgContacts tables", contentTypes: [] },
      { version: "3.0.2", date: "04-03-2025", text: "Added Devices and Org Contacts", contentTypes: [] },
      { version: "3.0.1", date: "28-10-2025", text: "Fixed a typo in the data connector tile, correcting enta to Entra", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "11-09-2025", text: "Releasing a new Microsoft Entra ID Assets connector solution in Content Hub and Data Connector gallery.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Microsoft Entra ID Protection",
    entries: [
      { version: "3.2.1", date: "15-10-2026", text: "Added 1 disabled Defender XDR Custom Detection (CorrelateIPC_Unfamiliar-Atypical.yaml) alongside the existing Sentinel Analytic Rule and updated the solution package to 3.2.1.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.4", date: "07-05-2026", text: "Updated the CorrelateIPC_Unfamiliar-Atypical Analytic Rule for better correlation accuracy and improved detection coverage.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.3", date: "07-07-2025", text: "To enhance functionality, improve entity mappings, and update playbook configurations.", contentTypes: ["Playbook"] },
      { version: "3.0.2", date: "07-04-2025", text: "Updated ConnectivityCriteria Type in Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "18-01-2024", text: "Updated mapping in Analytic Rule for better correlation", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "09-11-2023", text: "Changes for rebranding from Azure Active Directory Identity Protection to Microsoft Entra ID Protection", contentTypes: [] },
    ],
  },
  {
    name: "Microsoft Exchange Security - Exchange On-Premises",
    entries: [
      { version: "3.4.0", date: "29-07-2026", text: "Migrate from Log Analytics API to Azure Monitor API", contentTypes: [] },
      { version: "3.3.2", date: "26-03-2025", text: "Update documentation link to new repository", contentTypes: [] },
      { version: "3.3.0", date: "26-08-2024", text: "Add Compare in Exchange Security Review. Create DataConnectors for Azure Monitor Agent. Correct bugs", contentTypes: ["Data Connector"] },
      { version: "3.2.0", date: "09-04-2024", text: "Explode \"ExchangeAdminAuditLogEvents\" dataconnector to multiple simplier dataconnectors", contentTypes: ["Data Connector"] },
      { version: "3.1.5", date: "26-04-2024", text: "Fix Typpo in DataConnector", contentTypes: ["Data Connector"] },
      { version: "3.1.4", date: "18-04-2024", text: "Repackaged for parser issue while redeployment", contentTypes: ["Parser"] },
      { version: "3.1.3", date: "10-04-2024", text: "Updated DataConnector last Log indicator and IsConnected queries by including Application and System Log Event Types", contentTypes: ["Data Connector"] },
      { version: "3.1.2", date: "20-02-2024", text: "Correct DataConnector last Log indicator and IsConnected queries", contentTypes: ["Data Connector"] },
      { version: "3.1.1", date: "18-12-2023", text: "Update Parsers parameters", contentTypes: ["Parser"] },
      { version: "3.1.0", date: "01-11-2023", text: "Added Watchlist to track activities on VIPs' Mailboxes. Change ExchangeAuditLog parser to work without watchlist and searching all type of VIP information", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "13-09-2023", text: "Readme file for Parsers and typo correction", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "23-08-2023", text: "ExchangeEnvironmentList parser name corrected in Workbooks.", contentTypes: ["Workbook","Parser"] },
    ],
  },
  {
    name: "Microsoft Exchange Security - Exchange Online",
    entries: [
      { version: "3.2.0", date: "29-07-2026", text: "Migrate from Log Analytics API to Azure Monitor API", contentTypes: [] },
      { version: "3.1.7", date: "26-03-2025", text: "Update documentation link to new repository", contentTypes: [] },
      { version: "3.1.6", date: "30-08-2024", text: "Correct bug on LasdtReceivedData of DataConnector. and change parser", contentTypes: ["Data Connector","Parser"] },
      { version: "3.1.5", date: "15-05-2024", text: "Enhancement in existing Parser", contentTypes: ["Parser"] },
      { version: "3.1.4", date: "30-04-2024", text: "Repackaged for parser issue", contentTypes: ["Parser"] },
      { version: "3.1.3", date: "25-04-2024", text: "Repackaged for parser issue with old names", contentTypes: ["Parser"] },
      { version: "3.1.2", date: "18-04-2024", text: "Repackaged for parser issue while update", contentTypes: ["Parser"] },
      { version: "3.1.1", date: "19-03-2024", text: "Manually updated package content", contentTypes: [] },
      { version: "3.0.5", date: "20-02-2024", text: "Correct DataConnector last Log indicator", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "18-12-2023", text: "Correct Parser parameters and force version update", contentTypes: ["Parser"] },
      { version: "3.0.3", date: "05-12-2023", text: "Added parameters in Parser to fix default values issue.", contentTypes: ["Parser"] },
      { version: "3.0.2", date: "01-11-2023", text: "Added a Parser to verify if user is Microsoft Exchange Security VIP (Watchlist)", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "13-09-2023", text: "Readme file for parsers added and typo correction", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "23-08-2023", text: "ExchangeEnvironmentList parser name corrected in Workbooks.", contentTypes: ["Workbook","Parser"] },
    ],
  },
  {
    name: "Microsoft PowerBI",
    entries: [
      { version: "3.2.2", date: "20-10-2026", text: "Added Defender XDR Workbook (MicrosoftPowerBIActivityWorkbook.json) migrated to Advanced Hunting for unified Defender portal deployment and updated the Microsoft PowerBI solution package to V3.1.", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "04-09-2023", text: "Updated Data Connector and Workbook template metadata for Content Hub v3 packaging.", contentTypes: ["Data Connector","Workbook"] },
      { version: "2.0.1", date: "21-03-2023", text: "Added Microsoft PowerBI Activity Workbook for monitoring user activities across dashboards, reports, and datasets.", contentTypes: ["Workbook"] },
      { version: "2.0.0", date: "23-05-2022", text: "Initial Solution Release with Microsoft PowerBI Data Connector.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Microsoft Purview",
    entries: [
      { version: "3.2.2", date: "25-10-2026", text: "Added Defender XDR Custom Detections and XDR Workbooks for Microsoft Purview migration, and repackaged the V3.1 solution.", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "27-03-2025", text: "Data Connector [Microsoft Purview] Globally Available", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Microsoft Purview Information Protection",
    entries: [
      { version: "3.0.1", date: "02-11-2026", text: "Moved connector from preview to GA", contentTypes: [] },
      { version: "3.0.0", date: "19-03-2024", text: "Adjust wording for Microsoft Purview Information Protection logs - log source isn't Azure Diagnostics for this one", contentTypes: [] },
    ],
  },
  {
    name: "Microsoft Purview Insider Risk Management",
    alias: "MicrosoftPurviewInsiderRiskManagement",
    entries: [
      { version: "3.2.2", date: "25-10-2026", text: "Added Defender XDR Custom Detection rules (XDR Detections/) and migrated Workbook (XDR Workbooks/) for Unified Security Operations Platform compatibility.", contentTypes: ["Workbook"] },
      { version: "3.0.6", date: "07-04-2025", text: "Updated ConnectivityCriteria Type in Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.5", date: "10-04-2024", text: "Updated Entity Mappings InsiderRiskyAccessByApplication.yaml", contentTypes: [] },
      { version: "3.0.4", date: "07-11-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID.", contentTypes: [] },
      { version: "3.0.3", date: "10-10-2023", text: "Updated Workbook template to replace the datatype InformationProtectionLogs_CL to MicrosoftPurviewInformationProtection", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "04-10-2023", text: "Updated Workbook template to fix Signinlogs datatype", contentTypes: ["Workbook"] },
      { version: "3.0.1", date: "20-09-2023", text: "Updated Workbook template to fix the invaild json issue", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "17-07-2023", text: "Updating Analytic Rules with grouping configuration(Single Alert)", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "Microsoft Sysmon For Linux",
    entries: [
      { version: "3.0.0", date: "26-07-2024", text: "Deprecated Data Connector.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Microsoft Windows SQL Server Database Audit",
    entries: [
      { version: "3.0.1", date: "18-03-2024", text: "Change in Hunting Queries description", contentTypes: ["Hunting Query"] },
      { version: "3.0.0", date: "10-07-2023", text: "Updated Parser to correctly parse failed login events", contentTypes: ["Parser"] },
    ],
  },
  {
    name: "Mimecast",
    entries: [
      { version: "3.1.1", date: "23-10-2026", text: "Added Mimecast Human Risk Data Connector (CCF) with Parsers and Workbook.", contentTypes: ["Data Connector","Workbook","Parser"] },
      { version: "3.1.0", date: "29-10-2025", text: "Added Log Ingestion API support in Data Connectors. Added Government button for support.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "12-02-2025", text: "Updated default table for MimecastAudit to get the Connected label on Data Connector UI page.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "09-09-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Mimecast Audit",
    alias: "MimecastAudit",
    entries: [
      { version: "3.0.2", date: "06-03-2025", text: "Solution Deprecated", contentTypes: [] },
      { version: "3.0.1", date: "05-12-2023", text: "Enhanced Dataconnector to use existing workspace and updated checkpoint mechanism", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "23-08-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Mimecast Events-CCF",
    alias: "MimecastEvents-CCF",
    entries: [
      { version: "3.0.1", date: "06-11-2026", text: "Added Workbook for Mimecast security events monitoring.", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "06-07-2026", text: "Initial release: Mimecast Event Push CCF (Push) data connector, 7 parsers.", contentTypes: ["Data Connector","Parser"] },
    ],
  },
  {
    name: "Mimecast SEG",
    alias: "MimecastSEG",
    entries: [
      { version: "3.0.2", date: "06-03-2025", text: "Solution Deprecated", contentTypes: [] },
      { version: "3.0.1", date: "05-12-2023", text: "Enhanced Dataconnector to use existing workspace and updated checkpoint mechanism", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "23-08-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Mimecast TI Regional",
    alias: "MimecastTIRegional",
    entries: [
      { version: "3.0.2", date: "06-03-2025", text: "Solution Deprecated", contentTypes: [] },
      { version: "3.0.1", date: "05-12-2023", text: "Enhanced Dataconnector to use existing workspace and updated checkpoint mechanism", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "23-08-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Mimecast TTP",
    alias: "MimecastTTP",
    entries: [
      { version: "3.0.2", date: "06-03-2025", text: "Solution Deprecated", contentTypes: [] },
      { version: "3.0.1", date: "05-12-2023", text: "Enhanced Dataconnector to use existing workspace and updated checkpoint mechanism", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "23-08-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Minemeld",
    entries: [
      { version: "3.0.0", date: "03-04-2024", text: "Added RleaseNotes file for Minemeld solution", contentTypes: [] },
    ],
  },
  {
    name: "Miro",
    entries: [
      { version: "3.1.1", date: "26-10-2026", text: "Renamed the AI Interaction Logs table from MiroAILogs_CL to MiroAIInteractionLogs_CL and every AI Interaction Logs connector resource to MiroAIInteractionLogs*; queries that read the old table name must use the new one.", contentTypes: [] },
      { version: "3.1.0", date: "20-10-2026", text: "Added the AI Interaction Logs CCF connector (Beta) and the ai, ai_assisted and actor columns to Content Logs; the Content Logs and AI Interaction Logs pollers now throttle paged requests. Setup steps explain that the SIEM toggle creates one token with every log scope the organization is entitled to.", contentTypes: [] },
      { version: "3.0.0", date: "05-12-2025", text: "Initial release of the Miro solution with two CCF connectors (Audit Logs and Content Logs).", contentTypes: [] },
    ],
  },
  {
    name: "MISP to Sentinel",
    alias: "MISP2Sentinel",
    entries: [
      { version: "3.1.0", date: "18-04-2026", text: "Support for the new Upload Indicators API", contentTypes: [] },
      { version: "3.0.0", date: "29-07-2023", text: "Data Connector Initial version of MISP2Sentinel with support for Upload Indicators API", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "MongoDB Atlas",
    alias: "MongoDBAtlas",
    entries: [
      { version: "3.0.8", date: "05-11-2025", text: "Fix slow UI for MongoDB Cluster ID validation.", contentTypes: [] },
      { version: "3.0.7", date: "29-10-2025", text: "Update extension bundle version, minor instructions update, publisherId update.", contentTypes: [] },
      { version: "3.0.6", date: "17-10-2025", text: "Add ability to pass MongoDB Client Secret via a key vault. Improve concurrency model used to ingest logs.", contentTypes: [] },
      { version: "3.0.5", date: "08-10-2025", text: "Removal of workspace creation. Add ability to pull logs from multiple MongoDB clusters.", contentTypes: [] },
      { version: "3.0.4", date: "01-10-2025", text: "Deployment UI updates. Fix Deploy to Azure button.", contentTypes: [] },
      { version: "3.0.3", date: "29-09-2025", text: "Fixed a bug in log filtering. Some improvements to UI text.", contentTypes: [] },
      { version: "3.0.2", date: "25-09-2025", text: "Fixed bad link to logo in Solution json. Fixed Deploy to Azure links.", contentTypes: [] },
      { version: "3.0.1", date: "18-09-2025", text: "Improved filtering by log ID. Performance improvement to upload via Log Ingestion API in parallel.", contentTypes: [] },
      { version: "3.0.0", date: "17-09-2025", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "MongoDB Audit",
    alias: "MongoDBAudit",
    entries: [
      { version: "3.0.1", date: "23-12-2024", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "08-08-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Morphisec",
    entries: [
      { version: "3.2.0", date: "04-10-2026", text: "Added process, parent process, signature and user privilege columns to MorphisecAlerts_CL", contentTypes: [] },
      { version: "3.1.0", date: "10-09-2025", text: "Adding CCF connector", contentTypes: [] },
      { version: "3.0.1", date: "26-06-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "07-09-2023", text: "Addition of new Morphisec AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Mulesoft",
    entries: [
      { version: "3.2.3", date: "11-12-2026", text: "Promoted the MuleSoft CloudHub Application Logs Push CCF Data Connector to General Availability (GA). Added descriptions for log and alert table timestamps; polling configurations are unchanged.", contentTypes: ["Data Connector"] },
      { version: "3.2.2", date: "23-11-2026", text: "Added CloudHub 1.0/2.0 selection with shared Connected App OAuth2 credentials and one MulesoftCloudhubAlerts_CL destination, distinguished by CloudHubVersion; preserved parser access to historical 2.0 data, removed Basic for new CCF connections and corrected ARM workspace resolution. Simplified the CCF configuration UI, documented snapshots and migration, and changed Alerts polling to every 24 hours with a 48-hour connectivity window to reduce repeated collection without claiming ingestion deduplication.", contentTypes: ["Parser"] },
      { version: "3.2.1", date: "17-08-2026", text: "Promoted MuleSoft CloudHub Alerts CCF connector from Public Preview to GA.", contentTypes: [] },
      { version: "3.2.0", date: "02-07-2026", text: "Fixed Data Connectors Count issue on UI.", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "17-06-2026", text: "Added MuleSoft CloudHub Alerts CCF Connector & Logs CCF Push Connector for real-time log streaming via Log4j HTTP appender.", contentTypes: [] },
      { version: "3.1.0", date: "17-06-2026", text: "Updated Definition file by removing empty instructions.", contentTypes: [] },
      { version: "3.0.2", date: "09-09-2024", text: "Updated the python runtime version to 3.11", contentTypes: [] },
      { version: "3.0.1", date: "13-06-2024", text: "Updated Data Connector instructions to notify Cloudhub Application support.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Multi Cloud Attack Coverage Essentials - Resource Abuse",
    entries: [
      { version: "3.2.4", date: "23-12-2026", text: "Fix alert title column in Cross-Cloud Suspicious user activity observed in GCP rule.", contentTypes: [] },
      { version: "3.2.3", date: "28-10-2026", text: "Added Defender XDR Custom Detections for V3.1 dual-surface package", contentTypes: [] },
      { version: "3.0.3", date: "07-06-2024", text: "Analytical Rule description updated", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "08-04-2024", text: "Added Account and FullName in entity mapping", contentTypes: [] },
      { version: "3.0.1", date: "23-02-2024", text: "Tagged for dependent solutions for deployment", contentTypes: [] },
      { version: "3.0.0", date: "22-11-2023", text: "Initial Release", contentTypes: [] },
    ],
  },
  {
    name: "Nasuni",
    entries: [
      { version: "3.0.3", date: "03-01-2025", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "18-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "02-08-2023", text: "Solution Id and Tier Updated", contentTypes: [] },
      { version: "3.0.0", date: "14-07-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "NC Protect Data Connector",
    entries: [
      { version: "3.0.0", date: "15-01-2026", text: "Added NRT Analytic Rule (DownloadRateHighRule) that creates Microsoft Sentinel security incidents when a user's document download rate exceeds a configurable threshold within a defined time window. Added four Automation Rules (High, Medium, Low, Informational) that dynamically set incident severity based on watchlist configuration. Added Watchlist (NCP File Download Monitoring / NCPFDM) for externally configurable detection thresholds (download count, time window, severity). Renamed solution from \"archTIS\" to \"NC Protect Data Connector\".", contentTypes: ["Analytic Rule","Data Connector"] },
      { version: "2.0.2", date: "20-10-2021", text: "Updated Data Connector version", contentTypes: ["Data Connector"] },
      { version: "2.0.1", date: "20-10-2021", text: "Updated Data Connector configuration", contentTypes: ["Data Connector"] },
      { version: "2.0.0", date: "20-10-2021", text: "Updated Data Connector and Workbook", contentTypes: ["Data Connector","Workbook"] },
      { version: "1.1.0", date: "20-10-2021", text: "Added Workbook for NC Protect user activity logs", contentTypes: ["Workbook"] },
      { version: "1.0.2", date: "20-10-2021", text: "Updated Data Connector", contentTypes: ["Data Connector"] },
      { version: "1.0.1", date: "20-10-2021", text: "Updated Data Connector", contentTypes: ["Data Connector"] },
      { version: "1.0.0", date: "20-10-2021", text: "Initial solution release", contentTypes: [] },
    ],
  },
  {
    name: "NCSC-NL NDN Cyber Threat Intelligence Sharing",
    entries: [
      { version: "3.0.2", date: "16-12-2026", text: "Fix release, ARM template validation error ($connection) and TLP typo.", contentTypes: [] },
      { version: "3.0.1", date: "06-10-2025", text: "Fix release, such as Azure portal bug, broken link and typo corrections.", contentTypes: [] },
      { version: "3.0.0", date: "19-05-2025", text: "Initial release of the NCSC-NL NDNShareSTIXObjects Playbook.", contentTypes: ["Playbook"] },
    ],
  },
  {
    name: "NetApp Ransomware Resilience",
    entries: [
      { version: "3.1.0", date: "30-06-2026", text: "Added three new playbooks: Block User, Unblock User, and Volume Online for user access containment/recovery and volume restoration.", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "16-12-2025", text: "Added initial changes for Playbooks, Data Connectors and Analytics Rules.", contentTypes: ["Data Connector","Playbook"] },
    ],
  },
  {
    name: "NetClean ProActive",
    entries: [
      { version: "3.0.2", date: "30-01-2025", text: "Updated Analytic Rules, Workbook columns due to change in Data Connector", contentTypes: ["Analytic Rule","Data Connector","Workbook"] },
      { version: "3.0.1", date: "27-07-2023", text: "Updated solution to remove unwanted spaces from variables.", contentTypes: [] },
    ],
  },
  {
    name: "Netcraft Integration Gateway",
    alias: "NetcraftIntegrationGateway",
    entries: [
      { version: "3.0.0", date: "02-10-2026", text: "Initial release. CCF RestApiPoller connector for the Netcraft Integration Gateway, with parsers, workbooks, analytic rules, and hunting queries for Takedown, Domain Detection, Deep & Dark Web, Social, App, and Advert.", contentTypes: ["Analytic Rule","Hunting Query","Workbook","Parser"] },
    ],
  },
  {
    name: "Netskope Alert Events",
    alias: "NetskopeAlertEvents",
    entries: [
      { version: "3.0.1", date: "13-08-2026", text: "Added source storage subscription and resource group details to the data connector request for authorization validation.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "17-06-2026", text: "Initial solution release. Netskope Alerts & Events CCF (Blob Storage) connector, custom table NetskopeAlertEvents_CL, parser, 1 workbook, and 3 analytic rules.", contentTypes: ["Analytic Rule","Workbook","Parser"] },
    ],
  },
  {
    name: "Netskope v2",
    alias: "Netskopev2",
    entries: [
      { version: "3.1.6", date: "15-10-2026", text: "Restored the default Index value of the Netskope Alerts and Events connector (lost in 3.1.3) so a blank Index field keeps polling the original Netskope iterators (e.g. remediationIndex) instead of creating new ones and re-ingesting older data.", contentTypes: [] },
      { version: "3.1.5", date: "22-09-2026", text: "Fixed Netskope Alerts and Events connector Connect failure ('Expected a value of type Array, but received a value of type String') and renamed it to Netskope Alerts and Events. Added Netskope Client Status and Netskope AI SecOps CCF data connectors with parsers, the Netskope Client Status Dashboard workbook and analytic rules Netskope Client - Private Access disabled by user, Netskope Client - Internet Security disabled by user and Netskope - High Severity DLP Alert. Added 12 DLP Incident fields to NetskopeEventsDLP_CL. Deprecated Netskope Web Transactions Data Connector (using Azure Function).", contentTypes: ["Analytic Rule","Data Connector","Workbook","Parser"] },
      { version: "3.1.4", date: "30-03-2026", text: "Fix space in name. Rename to Netskope Alerts and Events (via Codeless Connector Framework)", contentTypes: [] },
      { version: "3.1.3", date: "20-03-2026", text: "Rename to Netskope Alerts and Events(via Codeless Connector Framework)", contentTypes: [] },
      { version: "3.1.2", date: "31-10-2025", text: "Added Dropdown in CCF UI page for data ingestion", contentTypes: [] },
      { version: "3.1.1", date: "15-10-2025", text: "Added CCF WebTx Parser and Dashboard", contentTypes: ["Parser"] },
      { version: "3.1.0", date: "12-08-2025", text: "Added Parsers and Dashboards for CCP and CE Data.", contentTypes: ["Parser"] },
      { version: "3.0.3", date: "08-04-2025", text: "Updated index value of api endpoint in CCP Data Connector poller files.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "30-05-2024", text: "Updated python packages of Netskope Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "03-05-2024", text: "Repackaged for Parser issue fix on reinstall.", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "03-04-2024", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Netskope Web Tx",
    alias: "NetskopeWebTx",
    entries: [
      { version: "3.0.2", date: "13-08-2026", text: "Added source storage subscription and resource group details to the data connector request for authorization validation.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "16-06-2026", text: "Expanded NetskopeWebTransactions_CL schema with 51 additional Web Transaction fields (threat protection, endpoint posture, process, identity/authorization, remote geo, action) across the DCR, custom table, and parser. Added new workbook sections (Threat Protection, Endpoint Posture, Process Activity, Identity & Authentication, Action Analysis). Data connector version bumped to 2.0.0 and Microsoft Sentinel branding fix.", contentTypes: ["Data Connector","Workbook","Parser"] },
      { version: "3.0.0", date: "11-02-2026", text: "Includes all CCF connector definitions and configurations.", contentTypes: [] },
    ],
  },
  {
    name: "Network Session Essentials",
    entries: [
      { version: "3.2.4", date: "09-11-2026", text: "Consolidated conditional _Im_NetworkSession union branches in Analytic Rules (AnomalyFoundInNetworkSessionTraffic, DetectPortMisuseByAnomalyBasedDetection) and Hunting Query (DetectPortMisuseByAnomalyHunting) into a single _Im_NetworkSession lookup filtered by directLookback to resolve Kusto CRT0013 semantic pass visitor limit errors.", contentTypes: ["Analytic Rule","Hunting Query"] },
      { version: "3.2.3", date: "09-11-2026", text: "Updated Parser NetworkSessionEssentialsCustomParser to include a fallback empty schema when optional custom summary tables are not present in the workspace.", contentTypes: ["Parser"] },
      { version: "3.2.2", date: "25-10-2026", text: "Added 6 Microsoft Defender XDR custom detections for ASIM Network Session analytics rules and packaged V3.1 solution.", contentTypes: [] },
      { version: "3.0.13", date: "16-09-2026", text: "Added NetworkSessionEssentialsCustomParser to parse and normalize the tables used in dependent Security Content. Updated Workbooks and Analytic rules to use parser.", contentTypes: ["Analytic Rule","Workbook","Parser"] },
      { version: "3.0.12", date: "02-09-2026", text: "Added Summarize Data for Network Session Essentials using log ingestion API Playbook", contentTypes: ["Playbook"] },
      { version: "3.0.11", date: "24-03-2026", text: "Bump solution version and Updated links to remove review.learn.", contentTypes: [] },
      { version: "3.0.10", date: "14-02-2026", text: "Updated links to remove review.learn.", contentTypes: [] },
      { version: "3.0.9", date: "06-02-2026", text: "Updated the relevant techniques in the hunting queries.", contentTypes: ["Hunting Query"] },
      { version: "3.0.8", date: "23-09-2025", text: "Removed duplicate and redundant query blocks that previously handled different eps ranges, reducing code complexity and improving maintainability.", contentTypes: [] },
      { version: "3.0.7", date: "04-07-2025", text: "Summary rules added and updated requiredDataConnectors.", contentTypes: [] },
      { version: "3.0.6", date: "15-04-2025", text: "Updated Analytic Rule NetworkPortSweepFromExternalNetwork.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.5", date: "12-12-2024", text: "Added IllumioSaaS solution in a domain solution list", contentTypes: [] },
      { version: "3.0.4", date: "03-06-2024", text: "Added missing AMA Data Connector reference in Analytical rule and Hunting Query.", contentTypes: ["Analytic Rule","Hunting Query","Data Connector"] },
      { version: "3.0.3", date: "12-03-2024", text: "Added 3 new Hunting Queries and 2 new Analytic Rules.", contentTypes: ["Analytic Rule","Hunting Query"] },
      { version: "3.0.2", date: "07-02-2024", text: "Updated Analytic Rule (DetectPortMisuseByAnomalyBasedDetection).", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "07-02-2024", text: "Updated Solution description.", contentTypes: [] },
      { version: "3.0.1", date: "02-01-2024", text: "Tagged for dependent solutions for deployment.", contentTypes: [] },
      { version: "3.0.0", date: "24-07-2023", text: "Updated ApiVersion for Watchlist.", contentTypes: [] },
    ],
  },
  {
    name: "Network Threat Protection Essentials",
    entries: [
      { version: "3.2.2", date: "25-10-2026", text: "Added Defender XDR custom detections and migrated solution package to V3.1 format.", contentTypes: [] },
      { version: "3.0.2", date: "13-01-2026", text: "Updated non-functional links from Exploit and Pentest Framework User Agent Hunting query", contentTypes: ["Hunting Query"] },
      { version: "3.0.1", date: "23-02-2024", text: "Tagged for dependent solutions for deployment", contentTypes: [] },
      { version: "3.0.0", date: "19-12-2023", text: "Corrected typo mistake *Microsoft Windows DNS* to *Windows Server DNS*", contentTypes: [] },
    ],
  },
  {
    name: "Netwrix Auditor",
    entries: [
      { version: "3.0.2", date: "22-11-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "10-07-2024", text: "Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "29-08-2023", text: "Addition of new Netwrix Auditor AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "NGINX HTTP Server",
    entries: [
      { version: "3.2.2", date: "02-11-2026", text: "Added Defender XDR Custom Detections and XDR Workbook for NGINX HTTP Server migration, and repackaged the V3.1 solution.", contentTypes: ["Workbook"] },
      { version: "3.0.1", date: "13-12-2024", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "08-08-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "NIST SP 800-53",
    alias: "NISTSP80053",
    entries: [
      { version: "3.2.2", date: "22-10-2026", text: "Added Defender XDR Custom Detection and Defender Workbook for NIST SP 800-53 R4", contentTypes: ["Workbook"] },
      { version: "3.0.4", date: "31-08-2026", text: "Fixed gov deploy to azure button and repackage", contentTypes: [] },
      { version: "3.0.3", date: "19-01-2026", text: "EOP rebrand (updated minor link and link title changes)", contentTypes: [] },
      { version: "3.0.2", date: "23-09-2025", text: "Updated the workbook with new links and fixed broken metrics.", contentTypes: ["Workbook"] },
      { version: "3.0.1", date: "31-01-2024", text: "Updated the solution to fix Analytic Rules deployment issue", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "09-11-2023", text: "Changes for rebranding from Azure Active Directory Identity Protection to Microsoft Entra ID Protection", contentTypes: [] },
    ],
  },
  {
    name: "Nord Stellar",
    alias: "NordStellar",
    entries: [
      { version: "3.0.1", date: "19-08-2026", text: "Set TimeGenerated to ingestion time so historical events are not dropped; original event timestamp preserved in new EventTime column. Fixed AssetType/AssetValue mapping for CONSUMER_CREDENTIAL events.", contentTypes: [] },
      { version: "3.0.0", date: "27-05-2026", text: "Initial release of the NordStellar (Push) connector built on the Codeless Connector Framework. Adds a unified NordStellar_CL table, a Data Collection Rule with KQL transform, OAuth 2.0 client-credentials authentication, and support for all NordStellar event types across the Leaked Data, Dark Web Monitoring, Domain Squatting, and Attack Surface modules.", contentTypes: [] },
    ],
  },
  {
    name: "NordPass",
    entries: [
      { version: "3.1.0", date: "11-11-2026", text: "Migrated the data connector to the NordPass Activities API v2. Added the NordPassActivities parser, which normalizes both v1 and v2 rows so existing data keeps working. Retargeted all 9 Analytic Rules to the parser. Extended the custom table and DCR to the v2 schema. Removed the Workbook.", contentTypes: ["Analytic Rule","Data Connector","Workbook","Parser"] },
      { version: "3.0.2", date: "15-09-2026", text: "Added the missing DCR stream declaration, required by Azure Monitor validation for custom streams used with transformKql.", contentTypes: [] },
      { version: "3.0.1", date: "25-08-2025", text: "Added new Activity Logs", contentTypes: [] },
      { version: "3.0.0", date: "22-04-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Nozomi Networks",
    alias: "NozomiNetworks",
    entries: [
      { version: "3.0.3", date: "21-11-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "12-07-2024", text: "Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "22-12-2023", text: "Query issue fixed in AMA Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "13-09-2023", text: "Addition of new NozomiNetworks AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Obsidian Datasharing",
    entries: [
      { version: "3.0.0", date: "25-09-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Okta Single Sign-On",
    entries: [
      { version: "3.2.3", date: "01-12-2026", text: "Updated Okta V2 connector rate-limit evaluation, custom rate-limit response headers, and setup guidance; added table and column descriptions to the Data Connector schema.", contentTypes: ["Data Connector"] },
      { version: "3.2.2", date: "25-10-2026", text: "Restored DeployParser parameter and Parser resource deployment condition for the OktaSSO Parser alongside the nine disabled Defender XDR Custom Detections and one Defender XDR Workbook so Content Hub installation and multi-workspace deployment succeed.", contentTypes: ["Workbook","Parser"] },
      { version: "3.2.1", date: "15-10-2026", text: "Added 9 disabled Defender XDR Custom Detections and 1 Defender XDR Workbook (OktaSingleSignOn.json) alongside the existing Sentinel content, updated the reference link in azuredeploy_Okta_native_poller_connector_v2.json, and updated the solution package to 3.2.1.", contentTypes: ["Workbook"] },
      { version: "3.1.11", date: "28-09-2026", text: "Removed the deprecated Okta Single Sign-On Azure Function data connector from the solution package", contentTypes: ["Data Connector"] },
      { version: "3.1.10", date: "09-09-2026", text: "Updated the Okta Data Connector to retrieve up to 1000 events per page, throttle initial and paginated requests, and handle HTTP 429 responses using rate-limit-aware retries.", contentTypes: ["Data Connector"] },
      { version: "3.1.9", date: "30-07-2026", text: "Update KQL queries of Okta Analytics rules", contentTypes: [] },
      { version: "3.1.9", date: "30-07-2026", text: "Updated Azure Gov button image link.", contentTypes: [] },
      { version: "3.1.8", date: "10-07-2026", text: "Update Analytic rule and Hunting Queries for Okta SSO.", contentTypes: ["Analytic Rule","Hunting Query"] },
      { version: "3.1.7", date: "28-04-2026", text: "Update query with OktaSSO parser so that the OktaV2_CL table is considered.", contentTypes: ["Parser"] },
      { version: "3.1.6", date: "14-04-2026", text: "Deprecate Okta Single Sign-On (using Azure Function)", contentTypes: [] },
      { version: "3.1.5", date: "02-04-2026", text: "Rename CCF solution to Okta Single Sign-On (via Codeless Connector Framework).", contentTypes: [] },
      { version: "3.1.5", date: "02-04-2026", text: "Add SessionId variable and reference in template.", contentTypes: [] },
      { version: "3.1.4", date: "13-01-2026", text: "Updated non-functional link from MFA Fatigue (OKTA) Analytic rule", contentTypes: ["Analytic Rule"] },
      { version: "3.1.3", date: "05-02-2025", text: "Version Update", contentTypes: [] },
      { version: "3.1.2", date: "06-01-2025", text: "Removing Custom Entity mappings from Analytic Rule", contentTypes: ["Analytic Rule"] },
      { version: "3.1.1", date: "08-11-2024", text: "Fixed CCP Data Connector connection bug", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "27-11-2024", text: "Fixed Solution version in Maintemplate and resolved ARM template error", contentTypes: [] },
      { version: "3.0.10", date: "08-11-2024", text: "Updated Parser to fix the schema", contentTypes: ["Parser"] },
      { version: "3.0.9", date: "17-10-2024", text: "Updated package to fix connectivity of CCP connector", contentTypes: [] },
      { version: "3.0.8", date: "14-08-2024", text: "Data Connector Globally Available", contentTypes: ["Data Connector"] },
      { version: "3.0.7", date: "25-04-2024", text: "Repackaged for parser issue with old names", contentTypes: ["Parser"] },
      { version: "3.0.6", date: "17-04-2024", text: "Repackaged solution for parser fix", contentTypes: ["Parser"] },
      { version: "3.0.5", date: "08-04-2024", text: "Added Azure Deploy button for government portal deployments", contentTypes: [] },
      { version: "3.0.4", date: "18-03-2024", text: "Updated description in data file, data connector and added logo for ccp data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "08-03-2024", text: "Updated ccp with domainname in dcr, tables, name change in definition and poller", contentTypes: [] },
      { version: "3.0.2", date: "20-02-2024", text: "Updated _solutionVersion to resource specific version and repackage", contentTypes: [] },
      { version: "3.0.1", date: "24-01-2024", text: "New Analytic Rule added (UserSessionImpersonation.yaml)", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "10-10-2023", text: "Manual deployment instructions updated for Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Onapsis Defend",
    entries: [
      { version: "3.0.1", date: "21-11-2025", text: "Updated schema and added new fields.", contentTypes: [] },
      { version: "3.0.0", date: "01-08-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Onapsis Platform",
    entries: [
      { version: "3.0.0", date: "28-06-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "2.0.1", date: "01-02-2023", text: "Updated CreateUi file", contentTypes: [] },
    ],
  },
  {
    name: "OneLogin IAM",
    alias: "OneLoginIAM",
    entries: [
      { version: "3.2.2", date: "23-11-2026", text: "Updated Parser fields and mappings", contentTypes: ["Parser"] },
      { version: "3.0.4", date: "16-10-2026", text: "Added missing OneLogin event fields", contentTypes: [] },
      { version: "3.0.3", date: "29-07-2025", text: "Removed Deprecated Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "30-06-2025", text: "OneLoginIAM CCF Data Connector moving to GA.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "10-04-2025", text: "Migrated the Function app connector to CCF Data Connector and Updated Parser.", contentTypes: ["Data Connector","Parser"] },
      { version: "3.0.1", date: "10-04-2025", text: "Added Preview tag to CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "25-09-2023", text: "Modified Parser for query optimization.", contentTypes: ["Parser"] },
    ],
  },
  {
    name: "OneTrust",
    entries: [
      { version: "3.0.0", date: "24-10-2025", text: "Initial release of the OneTrust CCF connector.", contentTypes: [] },
    ],
  },
  {
    name: "Onplana",
    entries: [
      { version: "3.0.0", date: "19-12-2026", text: "Initial solution release: the Onplana Audit Log data connector (Codeless Connector Framework, RestApiPoller) and the OnplanaAudit_CL table.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Open AI",
    alias: "OpenAI",
    entries: [
      { version: "3.1.1", date: "23-06-2026", text: "Promote to GA", contentTypes: [] },
      { version: "3.1.0", date: "15-05-2026", text: "Updated OpenAI CCF connector to ingest chat completions to ASimAgentEventLogs", contentTypes: [] },
      { version: "3.0.0", date: "13-03-2026", text: "Added OpenAI CCF connector to support ingesting audit log and chat completions", contentTypes: [] },
    ],
  },
  {
    name: "Open VPN",
    alias: "OpenVPN",
    entries: [
      { version: "3.0.1", date: "18-12-2024", text: "Removed Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "19-07-2024", text: "Deprecated Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Oracle Cloud Infrastructure",
    entries: [
      { version: "3.2.3", date: "15-12-2026", text: "Fixed Data Connector (CCF) DCR mappings (SrcIpAddr, oci-original-url) and stopped ingesting Authorization, opc-obo-token, Cookie, and identity credential values. Updated Parser (OCILogs) and added OracleCloudInfraConnector (OCI_LogsV2_CL) alongside OracleCloudInfrastructureLogsConnector (OCI_Logs_CL) across Analytic Rules, Hunting Queries, XDR Detections, and Workbooks.", contentTypes: ["Analytic Rule","Hunting Query","Data Connector","Workbook","Parser"] },
      { version: "3.2.2", date: "22-10-2026", text: "Added Defender XDR custom detections and Defender XDR workbook support.", contentTypes: ["Workbook"] },
      { version: "3.0.11", date: "21-08-2026", text: "Prevent identity credential ingestion.", contentTypes: [] },
      { version: "3.0.10", date: "26-05-2026", text: "Updated OCI connector UI to include IAM permissions guidance and removed the \"Important -\" label.", contentTypes: [] },
      { version: "3.0.9", date: "10-02-2026", text: "Add support for group Cursor", contentTypes: [] },
      { version: "3.0.8", date: "05-02-2026", text: "fix name in package 3.0.7", contentTypes: [] },
      { version: "3.0.7", date: "26-01-2026", text: "Improve Instructions part of the connector with more InfoMessage.", contentTypes: [] },
      { version: "3.0.6", date: "09-12-2025", text: "Support Multistream + multi partition.", contentTypes: [] },
      { version: "3.0.5", date: "13-11-2025", text: "Updated partition id text box's description with zero-based indexing.", contentTypes: [] },
      { version: "3.0.4", date: "22-09-2025", text: "Updated the OCI CCF Data Connector instructions to include information about the partition ID limitation.", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "25-08-2025", text: "Moving OCI CCF Data Connector to GA", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "14-07-2025", text: "Introduced new CCF Connector to the Solution - \"OCI-Connector-CCP-Definition\".", contentTypes: [] },
      { version: "3.0.1", date: "05-10-2023", text: "Manual deployment instructions updated for Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "21-08-2023", text: "Modified the Parser by adding Columnifexists condition to avoid errors.", contentTypes: ["Parser"] },
    ],
  },
  {
    name: "Oracle Database Audit",
    alias: "OracleDatabaseAudit",
    entries: [
      { version: "3.2.3", date: "17-04-2026", text: "Added XDR Detections and XDR Workbooks and repackaged Solution for Defender XDR migration", contentTypes: ["Workbook"] },
      { version: "3.0.3", date: "11-12-2024", text: "Removed Deprecated Data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "23-07-2024", text: "Deprecated data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "26-04-2024", text: "Repackaged for fix on parser in maintemplate to have old parsername and parentid", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "19-12-2023", text: "Documentation changes for oracle data base audit", contentTypes: [] },
    ],
  },
  {
    name: "Oracle WebLogic Server",
    alias: "OracleWebLogicServer",
    entries: [
      { version: "3.2.3", date: "17-04-2026", text: "Added XDR Detections and XDR Workbooks and repackaged Solution for Defender XDR migration", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "23-12-2024", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "09-08-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "15-12-2023", text: "Updated the Parser field TreadId to ThreadId", contentTypes: ["Parser"] },
    ],
  },
  {
    name: "Orca Security Alerts",
    entries: [
      { version: "3.0.1", date: "11-08-2026", text: "Extended the OrcaAlerts_CL table schema and DCR stream declaration of the Microsoft Entra ID based data connector with additional Orca alert fields (account, asset, rule and tag attributes, including custom_tags). Existing columns are unchanged.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "23-06-2026", text: "Added Orca Security Alerts data connector using Microsoft Entra ID authentication (Push CCF connector with DCR/DCE and the Azure Monitor Logs Ingestion API). Updated the connector logo. The legacy Shared Key based connector is retained for backward compatibility and both connectors ingest into the same OrcaAlerts_CL table.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "OSSEC",
    entries: [
      { version: "3.0.2", date: "21-11-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "12-07-2024", text: "Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "28-08-2023", text: "Addition of new OSSEC AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Palo Alto CDL",
    alias: "PaloAltoCDL",
    entries: [
      { version: "3.2.3", date: "11-11-2026", text: "Updated Analytic Rules, XDR Detections, and Parser and repackaged Solution", contentTypes: ["Analytic Rule","Parser"] },
      { version: "3.2.2", date: "20-04-2026", text: "Migrated Analytic Rules and Workbooks to Defender XDR", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.3", date: "12-11-2024", text: "Removed Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "12-07-2024", text: "Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "12-06-2024", text: "Optimized parser", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "25-09-2023", text: "Addition of new PaloAltoCDL AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Palo Alto Cortex XDR",
    entries: [
      { version: "3.1.0", date: "08-11-2026", text: "Updated the Cortex XDR CCF connector with multi-instance connection management and connection-name tagging across all five feeds. Added endpoint-detail enrichment, including Last Origin IP, and updated polling, table schemas and API documentation links.", contentTypes: [] },
      { version: "3.0.5", date: "22-07-2026", text: "Adding parser & analytic rules from legacy Cortex XDR connector and removed 'CCP' from solution name", contentTypes: ["Analytic Rule","Parser"] },
      { version: "3.0.4", date: "12-06-2026", text: "Updating CCF Polling file to implement parameters", contentTypes: [] },
      { version: "3.0.3", date: "09-04-2025", text: "Updating CCF connector parameters", contentTypes: [] },
      { version: "3.0.2", date: "10-02-2025", text: "Advancing CCF Data Connector from Public preview to Global Availability.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "22-01-2025", text: "Added Preview tag to Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "17-12-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Palo Alto Cortex Xpanse CCF",
    entries: [
      { version: "3.0.1", date: "07-10-2025", text: "Palo Alto Cortex Xpanse CCF Data Connector Moving to GA.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "04-08-2025", text: "Initial Solution Release.", contentTypes: [] },
      { version: "3.0.0", date: "04-08-2025", text: "New CCF Data Connector 'Palo Alto Cortex Xpanse CCF'.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Palo Alto PAN-OS",
    alias: "PaloAlto-PAN-OS",
    entries: [
      { version: "3.2.2", date: "03-11-2026", text: "Added Defender XDR Custom Detections and XDR Workbooks for PaloAlto-PAN-OS migration, and repackaged the V3.1 solution.", contentTypes: ["Workbook"] },
      { version: "3.0.11", date: "13-01-2026", text: "Updated non-functional link from PaloAlto-NetworkBeaconing Analytic rule", contentTypes: ["Analytic Rule"] },
      { version: "3.0.10", date: "13-11-2025", text: "Adding New Detection Rule for Nmap Top 100 Port Scan", contentTypes: [] },
      { version: "3.0.9", date: "06-01-2025", text: "Removing Custom Entity mappings from Analytic Rule", contentTypes: ["Analytic Rule"] },
      { version: "3.0.8", date: "15-11-2024", text: "Corrected Data Connector count in CreateUiDefinition", contentTypes: ["Data Connector"] },
      { version: "3.0.7", date: "11-11-2024", text: "Removed Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.6", date: "12-07-2024", text: "Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.5", date: "30-04-2024", text: "Updated the Data Connector to fix conectivity criteria query", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "16-04-2024", text: "Fixed existing rule for sites with private IP addresses other than 10/8", contentTypes: [] },
      { version: "3.0.3", date: "11-04-2024", text: "Enhanced the existing Workbook as per requirement", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "12-02-2024", text: "Addition of new PaloAlto-PAN-OS AMA Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "22-01-2024", text: "Added subTechniques in Template", contentTypes: [] },
      { version: "3.0.0", date: "12-12-2023", text: "Fixed Playbooks issue", contentTypes: ["Playbook"] },
    ],
  },
  {
    name: "Palo Alto PAN-OS - Community Edition",
    entries: [
      { version: "3.0.0", date: "23-12-2026", text: "Initial solution release: PaloAltoPANOS Parser for native PAN-OS syslog, with Analytic Rules, Hunting Queries and Workbooks adapted from the PaloAlto-PAN-OS (CEF) solution", contentTypes: ["Analytic Rule","Hunting Query","Workbook","Parser"] },
    ],
  },
  {
    name: "Palo Alto Prisma Cloud",
    alias: "PaloAltoPrismaCloud",
    entries: [
      { version: "3.2.2", date: "29-10-2026", text: "Migrated 11 Analytic Rules to XDR Detections and 1 Workbook to XDR Workbooks.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.5", date: "02-10-2026", text: "Fixed API versions for saved searches resource in mainTemplate", contentTypes: [] },
      { version: "3.0.4", date: "27-10-2025", text: "Add missing \"detailed\" flag to CCF Data Connector polling config", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "10-10-2025", text: "CCF Data Connector Moving to GA.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "06-08-2025", text: "Change authentication type from Basic to JWT Token.", contentTypes: [] },
      { version: "3.0.1", date: "17-07-2025", text: "1 Analytic Rule updated with improved rule logic.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "17-07-2025", text: "Added new CCF Connector - *Palo Alto Prisma Cloud CSPM.*", contentTypes: [] },
      { version: "3.0.0", date: "18-08-2023", text: "Manual deployment instructions updated for Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Palo Alto Prisma Cloud CWPP",
    entries: [
      { version: "3.1.0", date: "14-12-2026", text: "Enabled multiple Data Connector connections with per-console PrismaCloudDomain enrichment and migration guidance while preserving the existing connector title; clarified table column descriptions.", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "12-10-2026", text: "Repackaged the solution to address the API version issue for DCR and changed the data connector parameters to have securestring.", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "03-01-2024", text: "Repackaged for _solutionVersion issue in resource", contentTypes: [] },
      { version: "3.0.2", date: "03-01-2024", text: "Updated package version and password as a securestring", contentTypes: [] },
      { version: "3.0.1", date: "30-11-2023", text: "Updated the data connector and its associated package", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "10-10-2023", text: "Added new files to support CCP CLV2 and its package", contentTypes: [] },
    ],
  },
  {
    name: "Panorays",
    entries: [
      { version: "3.0.1", date: "05-08-2026", text: "Fixed offer name mismatch between Partner Center and SolutionMetadata.json.", contentTypes: [] },
      { version: "3.0.1", date: "05-08-2026", text: "Fixed dcrConfig parameter reference chain in mainTemplate.json.", contentTypes: [] },
      { version: "3.0.1", date: "05-08-2026", text: "Updated connector definition and poller config per Microsoft Support guidance.", contentTypes: [] },
      { version: "3.0.1", date: "05-08-2026", text: "Converted required field from string to boolean in connector validations.", contentTypes: [] },
      { version: "3.0.1", date: "05-08-2026", text: "Bumped package version to 3.0.1 per Partner Center versioning requirement.", contentTypes: [] },
      { version: "3.0.0", date: "03-03-2026", text: "Includes all CCF connector definitions and configurations.", contentTypes: [] },
    ],
  },
  {
    name: "Pathlock_T Dn R",
    alias: "Pathlock_TDnR",
    entries: [
      { version: "3.0.1", date: "04-06-2026", text: "Added 77 Analytic Rules; updated Data Connector description and dataTypes; fixed MITRE tactic/technique mapping mismatches and replaced non-ASCII characters in Analytic Rules", contentTypes: ["Analytic Rule","Data Connector"] },
      { version: "3.0.0", date: "05-11-2025", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "PCI DSS Compliance",
    entries: [
      { version: "3.2.2", date: "04-11-2026", text: "Added Defender XDR XDR Workbook and updated Workbook query", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "16-10-2024", text: "Updated solution to fix content issue and data type for Workbook issue", contentTypes: ["Workbook"] },
    ],
  },
  {
    name: "Perimeter 81",
    entries: [
      { version: "3.0.0", date: "15-12-2026", text: "Converted the legacy Data Connector to a Codeless Connector Framework (CCF) Push connector and added the Perimeter81ActivityLogs parser to normalize legacy and new tables, with updated solution-packaged Workbook v1.0.3 and sample queries; users of the earlier PR parser alias must replace Perimeter81ActivityLogsV2 with Perimeter81ActivityLogs in their queries. Regenerated the V3 package with an explicitly scoped DCE resource ID and a cloud-independent uninstall URL; corrected the Check Point Portal event-forwarding documentation link.", contentTypes: ["Data Connector","Workbook","Parser"] },
    ],
  },
  {
    name: "Phosphorus",
    entries: [
      { version: "3.0.0", date: "15-08-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "PingFederate",
    entries: [
      { version: "3.2.3", date: "17-04-2026", text: "Added XDR Detections and XDR Workbooks and repackaged Solution for Defender XDR migration", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "22-11-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "12-07-2024", text: "Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "04-09-2023", text: "Addition of new PingFederate AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "PingOne",
    entries: [
      { version: "3.0.2", date: "14-08-2025", text: "PingOne CCF Data Connector moving to GA", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "23-07-2025", text: "Update to CCF Data Connector Readme File Link", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "23-06-2025", text: "Initial Solution release with one CCF Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Poly Swarm",
    alias: "PolySwarm",
    entries: [
      { version: "3.0.0", date: "21-10-2026", text: "Initial solution release. Two codeless Data Connectors bring PolySwarm indicators into ThreatIntelIndicators: one from your PolySwarm hunt results, one from the PolySwarm curated feed. Enrichment Playbooks for file hash, URL, IP address and domain entities, each with incident- and entity-triggered variants. Sandbox detonation Playbooks for URLs and Azure Storage blobs, plus two in preview: Outlook attachments and files retrieved through Microsoft Defender for Endpoint. A check quota Playbook. The sandbox playbooks create their results table, Data Collection Endpoint and Data Collection Rule themselves when deployed. Three Analytic Rules, four Hunting Queries, and a status Workbook that shows what has arrived from each connector and rule, reading only your own workspace.", contentTypes: ["Analytic Rule","Hunting Query","Data Connector","Playbook","Workbook"] },
    ],
  },
  {
    name: "Postgre SQL",
    alias: "PostgreSQL",
    entries: [
      { version: "3.0.1", date: "12-12-2024", text: "Removed Deprecated Data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "09-08-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Power Platform",
    entries: [
      { version: "3.1.3", date: "12-07-2024", text: "Removal of Power Apps, Power Platform Connectors, Power Platform DLP data connectors. Associated logs are now ingested via Power Platform Admin Activity data connector.Update of analytics rules to utilize PowerPlatfromAdminActivity table.Update data connectors DCR properties.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Prancer PenSuiteAI Integration",
    entries: [
      { version: "3.0.1", date: "19-03-2024", text: "Updated Workbook, Analytic Rules and Hunting Queries", contentTypes: ["Analytic Rule","Hunting Query","Workbook"] },
      { version: "3.0.0", date: "20-09-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Privara Unmask",
    entries: [
      { version: "3.2.3", date: "04-12-2026", text: "Workbook: the overview tiles now add up to \"Samples analysed\" (new tile \"Not completed\", analyses that did not complete and are not charged), and the spend tile also shows how many C2 results were at no charge.", contentTypes: ["Workbook"] },
      { version: "3.2.2", date: "04-12-2026", text: "Initial release: Privara Unmask data connector (Codeless Connector Framework, tables PrivaraUnmaskIndicators_CL and PrivaraUnmaskJobs_CL), 5 analytics rules (ASIM network session, DNS, web session and file event matches, new live C2), 4 hunting queries, the Privara Unmask workbook, and 2 playbooks (incident enrichment by SHA-256, C2 import to threat intelligence with the Upload STIX Objects API). A C2 recovered as a dead-drop URL on a shared service (for example a Telegram channel) matches only that exact URL, never the shared host.", contentTypes: ["Hunting Query","Data Connector","Playbook","Workbook"] },
    ],
  },
  {
    name: "PRODAFT USTA - Account Takeover Prevention",
    entries: [
      { version: "3.0.2", date: "03-08-2026", text: "Updated the backfill Playbook (v1.2) to create the PRODAFTUstaCompromisedCredentials_CL table when it does not exist yet, so the backfill can run before the Data Connector has ingested its first record; adds a TableRetentionDays parameter. Also builds the Data Connector paging nextPageUrl with the ARM uri() function instead of concat() so the template passes the ARM-TTK *URIs Should Be Properly Constructed* validation, and tolerates a trailing slash on the USTA base URL.", contentTypes: ["Data Connector","Playbook"] },
      { version: "3.0.1", date: "27-07-2026", text: "Updated the backfill Playbook to self-provision its Data Collection Endpoint (DCE) and Data Collection Rule (DCR) and to grant its managed identity the *Monitoring Metrics Publisher* role on the DCR. Removes the manual ingestion-endpoint URI and DCR immutable-ID setup previously required to run the backfill.", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "06-07-2026", text: "Initial Solution Release. Codeless (CCF) data connector for compromised-credential tickets with ingestion-time password redaction (only strength signals are stored). Two Analytic Rules (corporate credential compromised; compromised credential used in a successful Entra ID sign-in), one Hunting Query, an overview Workbook, a query-time dedup Parser, and an on-demand backfill Playbook (Logs Ingestion API via managed identity) for loading historical data.", contentTypes: ["Analytic Rule","Hunting Query","Data Connector","Playbook","Workbook","Parser"] },
    ],
  },
  {
    name: "PRODAFT USTA - IoC Threat Intelligence",
    entries: [
      { version: "3.0.0", date: "08-07-2026", text: "Initial Solution Release. Ingests PRODAFT USTA indicators of compromise (malicious URLs, malware hashes, phishing sites) into Microsoft Sentinel Threat Intelligence as STIX 2.1 indicators via the Upload STIX Objects API. Records that carry resolved ip_addresses also contribute ipv4-addr/ipv6-addr observables to the same indicator. Three import Playbooks (one per IoC feed, hourly, managed-identity), three on-demand backfill Playbooks (one per feed, 90 days by default), a Data Connector card, three Analytic Rules (TI-map URL/Domain/File-hash against the ThreatIntelIndicators table), and an overview Workbook.", contentTypes: ["Analytic Rule","Data Connector","Playbook","Workbook"] },
    ],
  },
  {
    name: "PRODAFT USTA - Payment Card Fraud Intelligence",
    entries: [
      { version: "3.0.0", date: "08-07-2026", text: "Initial Solution Release. Codeless (CCF) data connector for compromised payment-card tickets with ingestion-time PAN redaction (only BIN, last 4 digits, brand, and length are stored). Two Analytic Rules (payment card exposed; non-expired payment card exposed), one Hunting Query, an overview Workbook, a query-time dedup Parser, and an on-demand backfill Playbook (Logs Ingestion API via managed identity) for loading historical data.", contentTypes: ["Analytic Rule","Hunting Query","Data Connector","Playbook","Workbook","Parser"] },
    ],
  },
  {
    name: "Proofpoint On demand(POD) Email Security",
    entries: [
      { version: "3.1.5", date: "29-10-2026", text: "Update Analytic Rules, Hunting Queries and Workbook metadata to reference the CCF data connector (ProofpointCCPDefinition) and its tables.", contentTypes: ["Analytic Rule","Hunting Query","Data Connector","Workbook"] },
      { version: "3.1.4", date: "17-04-2026", text: "Update ProofpointPOD_PollingConfig.json to pass sinceTime parameter with firstWindowBackfillInMin configuration.", contentTypes: [] },
      { version: "3.1.3", date: "19-03-2026", text: "Update ProofpointPOD_PollingConfig.json to pass user-agent header with solution package version.", contentTypes: [] },
      { version: "3.1.2", date: "08-12-2025", text: "Update ProofpointPOD_PollingConfig.json to remove start and end time query params, it impacts time frames at server side and causes duplicate data ingestion.", contentTypes: [] },
      { version: "3.1.1", date: "03-11-2025", text: "Update support url in SolutionMetadata.json.", contentTypes: [] },
      { version: "3.1.0", date: "31-07-2025", text: "Updated Support details and publisherId in SolutionMetadata.json, updated Author details and Logo in Solution_ProofPointPOD.json from Microsoft to Proofpoint.", contentTypes: [] },
      { version: "3.0.5", date: "28-07-2025", text: "Removed Deprecated Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "06-05-2025", text: "Launching CCP Data Connector - *Proofpoint On Demand Email Security* from Public Preview to Global Availability.", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "12-03-2025", text: "Added new CCP Data Connector - *Proofpoint On Demand Email Security*.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "06-09-2024", text: "Updated the python runtime version to 3.11 in Data Connector Function App.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "02-05-2024", text: "Optimized Parser.", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "01-08-2023", text: "Updated solution logo with Microsoft Sentinel logo.", contentTypes: [] },
    ],
  },
  {
    name: "Proofpoint TAP",
    alias: "ProofPointTap",
    entries: [
      { version: "3.1.3", date: "19-03-2026", text: "Update ProofpointTAP_PollingConfig.json to pass user-agent header with solution package version.", contentTypes: [] },
      { version: "3.1.2", date: "22-01-2026", text: "Removed Playbook GetProofpointTAPEvents for TAP connector.", contentTypes: ["Playbook"] },
      { version: "3.1.1", date: "03-11-2025", text: "Update support url in SolutionMetadata.json.", contentTypes: [] },
      { version: "3.1.0", date: "31-07-2025", text: "Updated Support details and publisherId in SolutionMetadata.json, updated Author details and Logo in Solution_ProofTap.json from Microsoft to Proofpoint.", contentTypes: [] },
      { version: "3.0.10", date: "28-07-2025", text: "Removed Deprecated Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.9", date: "20-06-2025", text: "Expanded the query for *ProofpointTAPEvent* Parser to include additional columns and data sources (V2).", contentTypes: ["Parser"] },
      { version: "3.0.8", date: "06-05-2025", text: "Launching CCP Data Connector *Proofpoint TAP (via Codeless Connector Platform)* from Public Preview to Global Availability.", contentTypes: ["Data Connector"] },
      { version: "3.0.7", date: "21-04-2025", text: "Correction in CCP Connector DCR File to resolve deployment issue.", contentTypes: [] },
      { version: "3.0.6", date: "04-04-2025", text: "New CCP Connector added *Proofpoint TAP (via Codeless Connector Platform)*.", contentTypes: [] },
      { version: "3.0.5", date: "12-01-2025", text: "Updated Analytic Rule MalwareLinkClicked.yaml.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.4", date: "26-04-2024", text: "Repackaged for fix on parser in maintemplate to have old parsername and parentid.", contentTypes: ["Parser"] },
      { version: "3.0.3", date: "16-04-2024", text: "Repackaged for parser issue in maintemplate.", contentTypes: ["Parser"] },
      { version: "3.0.2", date: "10-04-2024", text: "Added Azure Deploy button for government portal deployments.", contentTypes: [] },
      { version: "3.0.1", date: "10-10-2023", text: "Manual deployment instructions updated for Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "01-08-2023", text: "Updated solution logo with Microsoft Sentinel logo.", contentTypes: [] },
    ],
  },
  {
    name: "Pulse Connect Secure",
    entries: [
      { version: "3.2.2", date: "28-10-2026", text: "Added Defender XDR analytics detections and workbooks for Pulse Connect Secure.", contentTypes: ["Workbook"] },
      { version: "3.0.4", date: "07-01-2025", text: "Removed Custom Entity mappings from Analytic Rule", contentTypes: ["Analytic Rule"] },
      { version: "3.0.3", date: "16-12-2024", text: "Removed Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "01-08-2024", text: "Update Parser as part of Syslog migration", contentTypes: ["Parser"] },
      { version: "3.0.2", date: "01-08-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "13-12-2023", text: "Updated broken link in Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "20-07-2023", text: "Corrected the links in the solution.", contentTypes: [] },
    ],
  },
  {
    name: "Pulumi Cloud Audit Logs",
    alias: "PulumiCloudAuditLogs",
    entries: [
      { version: "3.0.0", date: "06-10-2026", text: "Initial release.", contentTypes: [] },
      { version: "3.0.0", date: "06-10-2026", text: "Data Connector (CCF, Pulumi Cloud audit logs V2 API into PulumiAuditLogs_CL) \\|v 3.0.0", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "06-10-2026", text: "Analytic Rules (3) \\|v 1.0.0", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "Pure Storage",
    entries: [
      { version: "3.0.3", date: "05-11-2024", text: "Added new Analytic Rule a Playbook and a Parser", contentTypes: ["Analytic Rule","Playbook","Parser"] },
      { version: "3.0.2", date: "09-05-2024", text: "Repackaged for Parser issue fix on reinstall", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "03-05-2024", text: "Repackaged for Parser issue fix on reinstall", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "03-05-2024", text: "Added 2 new Analytic Rules and 3 new Playbooks", contentTypes: ["Analytic Rule","Playbook"] },
      { version: "3.0.0", date: "05-02-2024", text: "Initial Solution Release - Parser Only", contentTypes: ["Parser"] },
    ],
  },
  {
    name: "Q Crypton PQC Engine",
    alias: "QCryptonPQCEngine",
    entries: [
      { version: "3.0.1", date: "22-12-2026", text: "Added Azure Government cloud endpoint guidance. Updated author support email. Set TemplateSpec to false for 3.x.x packaging.", contentTypes: [] },
      { version: "3.0.0", date: "22-11-2026", text: "Initial release of the QCrypton PQC Engine solution. Includes 1 Data Connector (Codeless Connector Framework — RestApiPoller), 6 Analytic Rules, 1 Workbook, and 1 Playbook; added CredentialAccess tactic to VulnerableAlgorithmDetected and PQCDowngradeOnEngine analytic rules for MITRE ATT&CK T1040 mapping validation", contentTypes: ["Analytic Rule","Data Connector","Playbook","Workbook"] },
    ],
  },
  {
    name: "Q Crypton PQC Proxy",
    alias: "QCryptonPQCProxy",
    entries: [
      { version: "3.2.3", date: "22-12-2026", text: "Added Azure Government cloud endpoint guidance.", contentTypes: [] },
      { version: "3.2.2", date: "16-11-2026", text: "Initial release with 1 Data Connector (CCF), 6 Analytic Rules, 1 Workbook, and 1 Playbook; replaced T1499 with T1498 in TLSHandshakeFailureSpike and UpstreamConnectionFailures analytic rules; added WorkbooksMetadata entry with correct domain", contentTypes: ["Analytic Rule","Data Connector","Playbook","Workbook"] },
    ],
  },
  {
    name: "Q Crypton PQC Scanner",
    alias: "QCryptonPQCScanner",
    entries: [
      { version: "3.0.2", date: "22-12-2026", text: "Added Azure Government cloud endpoint guidance. Updated author support email. Set TemplateSpec to false for 3.x.x packaging.", contentTypes: [] },
      { version: "3.0.1", date: "13-11-2026", text: "Version bump and repackaging of the solution.", contentTypes: [] },
      { version: "3.0.0", date: "04-11-2026", text: "Initial release of the QCrypton PQC Scanner solution. Includes: 1 Data Connector (Codeless Connector Framework — RestApiPoller, PQReadiness_CL); 6 scheduled Analytic Rules (Key Vault vulnerable keys, Entra ID quantum-vulnerable certificates, App Gateway/Front Door classical TLS certs, App Service legacy TLS, long-lived certs signed classically, new vulnerable resource detection); 1 Workbook (PQ Readiness posture overview); 1 Playbook (Teams notification on incident).", contentTypes: ["Analytic Rule","Data Connector","Playbook","Workbook"] },
    ],
  },
  {
    name: "Q Crypton PQC Scanner Agent",
    alias: "QCryptonPQCScannerAgent",
    entries: [
      { version: "3.0.2", date: "22-12-2026", text: "Added Azure Government cloud endpoint guidance. Synchronized solution version to 3.0.2. Updated author support email. Set TemplateSpec to false for 3.x.x packaging.", contentTypes: [] },
      { version: "3.0.1", date: "14-12-2026", text: "Version bump and repackaging. Updated solution manifest component paths to match repository folder names. Bumped data connector, analytic rule, and solution component versions to 3.0.1. Corrected analytic rules count from 6 to 15 in solution description.", contentTypes: ["Analytic Rule","Data Connector"] },
      { version: "3.0.0", date: "04-11-2026", text: "Initial release of the QCrypton PQC Scanner Agent solution. Includes: 1 Data Connector (Codeless Connector Framework — RestApiPoller, polling QCrypton API for internal network scan findings); 15 scheduled Analytic Rules (6 core rules for network appliance quantum-vulnerable certificate, internal endpoint weak TLS, new quantum-vulnerable appliance detection, PQC-ready appliance confirmation, high-risk internal endpoint, appliance certificate expiring with classical algorithm; plus 9 vendor-specific rules for Palo Alto, Cisco, and Fortinet appliance firmware, inspection coverage, and VPN/IPSec configuration); 1 Workbook (Internal Network PQ Readiness dashboard with vendor breakdown, trend analysis, and certificate expiry tracking); 1 Playbook (Teams notification on Sentinel incidents).", contentTypes: ["Analytic Rule","Data Connector","Playbook","Workbook"] },
    ],
  },
  {
    name: "Q Crypton PQCVPN Overlay",
    alias: "QCryptonPQCVPNOverlay",
    entries: [
      { version: "3.0.2", date: "22-12-2026", text: "Added Azure Government cloud endpoint guidance.", contentTypes: [] },
      { version: "3.0.1", date: "11-12-2026", text: "PQC module update. Migrated ML-KEM-768 from Cloudflare CIRCL to Go standard library crypto/mlkem (implements FIPS 203) and ML-DSA-65 from CIRCL to Go standard library crypto/mldsa (implements FIPS 204). CMVP validation of these PQC algorithms under the Go Cryptographic Module is pending. Symmetric primitives continue to use the OpenSSL FIPS Provider (CMVP #5586). Removed Cloudflare CIRCL dependency entirely. Go version bumped from 1.22 to 1.27.", contentTypes: [] },
      { version: "3.0.0", date: "01-11-2026", text: "Initial release of the QCrypton PQC VPN Overlay solution. Includes 1 Data Connector (Codeless Connector Framework — RestApiPoller), 6 Analytic Rules, 1 Workbook, and 1 Playbook.", contentTypes: ["Analytic Rule","Data Connector","Playbook","Workbook"] },
    ],
  },
  {
    name: "Qualys VM",
    alias: "QualysVM",
    entries: [
      { version: "3.2.2", date: "21-10-2026", text: "Added Microsoft Defender XDR Custom Detections migrated from the Analytic Rules and a Defender XDR version of the Workbook; updated Analytic Rule New High Severity Vulnerability Detected Across Multiple Hosts.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.1.1", date: "22-09-2026", text: "Updated the Playbooks to fix the Azure deploy button issue for GOV and corrected the parameter value for Service Endpoint.", contentTypes: ["Playbook"] },
      { version: "3.1.0", date: "14-09-2026", text: "Updated the QualysHostDetection Parser to reliably parse both single-object and array detection responses from the CCF connector.", contentTypes: ["Parser"] },
      { version: "3.0.11", date: "10-09-2026", text: "Updated the Qualys Host Detection Parser to deduplicate repeated V3 snapshots using stable vulnerability content and lifecycle fields, preserve ingestion TimeGenerated, and expose the source timestamp as DetectionTime. Updated the CCP Data Connector to use explicit table references for Defender portal query compatibility.", contentTypes: ["Data Connector","Parser"] },
      { version: "3.0.10", date: "22-06-2026", text: "Increased CCP Connector request timeout to 300s (platform max), reduced query window to 10 min, added a connectivity check using the /msp/about.php endpoint, and clarified Truncation Limit options to reduce timeouts on large environments.", contentTypes: [] },
      { version: "3.0.9", date: "29-05-2026", text: "Adding new query string parameter", contentTypes: [] },
      { version: "3.0.8", date: "14-05-2026", text: "Bumping API version", contentTypes: [] },
      { version: "3.0.7", date: "18-11-2025", text: "Adding adjustable API partition limit & rate limit protection.", contentTypes: [] },
      { version: "3.0.6", date: "18-09-2025", text: "Updated Analytic rules, Parsers, and Workbooks in Sentinel solution content for CCF connector compatibility.", contentTypes: ["Analytic Rule","Workbook","Parser"] },
      { version: "3.0.5", date: "29-07-2025", text: "Removed Deprecated Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "30-06-2025", text: "QualysVM CCF Data Connector moving to GA", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "27-05-2025", text: "New CCP Connector added to the Solution.", contentTypes: [] },
      { version: "3.0.2", date: "08-04-2025", text: "Add HostTags to Data Connector and Parsers.", contentTypes: ["Data Connector","Parser"] },
      { version: "3.0.1", date: "07-01-2025", text: "Removed Custom Entity mappings from Analytic Rule.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "16-04-2024", text: "Added Deploy to Azure Goverment button for Government portal in Dataconnector.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Qualys VM Knowledgebase",
    entries: [
      { version: "3.2.1", date: "17-12-2026", text: "Corrected the Azure Function Data Connector Azure Government deployment badge URL and repackaged the solution for Marketplace resubmission.", contentTypes: ["Data Connector"] },
      { version: "3.2.0", date: "17-12-2026", text: "Added multi-instance support to the CCF Data Connector with a connections grid, unique connection aliases, independent credentials and filters, legacy connection upgrade guidance, and a sample Knowledge Base query. Quoted the workspace placeholder in connection resource names for portal substitution.", contentTypes: ["Data Connector"] },
      { version: "3.1.4", date: "11-09-2026", text: "Updated the CCF Data Connector to use the QualysKnowledgeBase schema, explicit table queries, configurable discovery and patchability filters, current Qualys API documentation links, and simplified migration guidance; restored a meaningful All discovery-method key while omitting that optional API filter. Enhanced the QualysKB Parser to normalize all 22 fields and deduplicate record versions by QID and last modification time.", contentTypes: ["Data Connector","Parser"] },
      { version: "3.1.3", date: "17-07-2026", text: "CCF connector - fix incomplete data ingestion.", contentTypes: [] },
      { version: "3.1.2", date: "29-04-2026", text: "Moving Connector to GA.", contentTypes: [] },
      { version: "3.1.1", date: "23-04-2026", text: "Moved endpoint to target Qualys KB API v4.0", contentTypes: [] },
      { version: "3.1.0", date: "19-03-2026", text: "Added Codeless Connector to solution and updated parser to add fields and clean up typos.", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "03-05-2024", text: "Added Deploy to Azure Goverment button for Government portal in Dataconnector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "03-05-2024", text: "Fixed Metadata issue for ParserName and ParentId mismatch", contentTypes: [] },
      { version: "3.0.0", date: "12-10-2023", text: "Manual deployment instructions updated for Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Quokka",
    entries: [
      { version: "3.0.1", date: "13-01-2026", text: "Fix an issue with the CCF Data Connector that prevented it from polling data.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "07-11-2025", text: "Initial Solution Release for Quokka CCF Data Connector with an Analytic Rule and a Workbook.", contentTypes: ["Analytic Rule","Data Connector","Workbook"] },
    ],
  },
  {
    name: "Radiflow",
    entries: [
      { version: "3.0.0", date: "18-05-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Rapid7Insight VM",
    alias: "Rapid7InsightVM",
    entries: [
      { version: "3.4.0", date: "01-12-2026", text: "Updated Rapid7InsightVM CCF data connector to support multiple connections with unique aliases, per-connection region settings, and grid-based management of Assets and Vulnerabilities pollers. Added guidance that existing pollers continue running but may not appear in the connections grid.", contentTypes: ["Data Connector"] },
      { version: "3.3.1", date: "18-09-2026", text: "Updated Rapid7InsightVM CCP data connector definition to use adjustable QueryWindow.", contentTypes: ["Data Connector"] },
      { version: "3.3.0", date: "01-07-2026", text: "Updated Rapid7InsightVM CCP data connector definition generally available.", contentTypes: ["Data Connector"] },
      { version: "3.2.0", date: "05-03-2026", text: "Added new Rapid7InsightVM CCP data connector", contentTypes: ["Data Connector"] },
      { version: "3.1.1", date: "05-02-2026", text: "Update Az Func packages related to InsightVMCloudData Connector", contentTypes: [] },
      { version: "3.1.0", date: "03-02-2026", text: "Update Data Connector to use latest 4.x Azure Functions extension bundles", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "03-05-2024", text: "Fixed Metadata issue for ParserName and ParentId mismatch", contentTypes: [] },
      { version: "3.0.0", date: "16-01-2024", text: "Updated Manual Deployment instructions in Data Connector Description", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Recorded Future",
    entries: [
      { version: "3.2.23", date: "14-09-2026", text: "Added OwnerOrganisationDetails/owner_organisation_details columns with ownership info for Classic and Playbook alerts. Action required: redeploy the Data Connectors template to add the new columns (see README).", contentTypes: ["Data Connector","Playbook"] },
      { version: "3.2.22", date: "11-09-2026", text: "Implemented a modernized data connector architecture by introducing shared infrastructure templates for DCE, DCR, table, and connector deployment, enabling MSI-authenticated data ingestion through the Logs Ingestion API, and updating workbooks, analytics, and documentation to align with the new _V2_CL schema.", contentTypes: ["Data Connector","Workbook"] },
      { version: "3.2.21", date: "16-08-2026", text: "Hardened Enterprise Sandbox API key handling and protected sensitive Logic Apps action data.", contentTypes: [] },
      { version: "3.2.20", date: "04-05-2026", text: "Removed incident creation from affected playbooks, in preparation for Microsoft Defender migration. Added Analytic Rules that will handle incident creation.", contentTypes: ["Analytic Rule","Playbook"] },
      { version: "3.2.19", date: "13-04-2026", text: "Added functionality to choose Sandbox region, changed to optional Enterprise Sandbox API token. Updated Indicator Import, moving evidence details from \"labels\" to \"external_references\".", contentTypes: [] },
      { version: "3.2.18", date: "03-02-2026", text: "To reduce noise in incident comments: updated RecordedFuture-IOC_Enrichment logic app with a RiskScoreThreshold parameter that defaults to 5. If an entity has a risk score lower than this threshold, we will not leave a comment on the incident.", contentTypes: [] },
      { version: "3.2.17", date: "12-08-2025", text: "Updated Indicator imports with deterministic STIX ID that should reduce the number duplicate IOCs. Updated RecordedFuture-Playbook-Alert-Importer to improve the description formatting. Updated documentation with typo fixes and clarifications.", contentTypes: ["Playbook"] },
      { version: "3.2.16", date: "08-05-2025", text: "Updated workbooks, analytic rules and hunting queries to new ThreatIntelIndicators schema. Removed deprecated analytic rules. Updated documentation to reflect changes.", contentTypes: ["Analytic Rule","Hunting Query","Workbook"] },
      { version: "3.2.15", date: "12-03-2025", text: "Fixed description of Playbooks.", contentTypes: ["Playbook"] },
      { version: "3.2.14", date: "30-01-2025", text: "Fix the name of IntelligenceCloud parameter in RecordedFuture-CustomConnector + other minor renames.", contentTypes: [] },
      { version: "3.2.13", date: "08-01-2025", text: "Removed Custom Entity mappings from Analytic rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.2.12", date: "28-11-2024", text: "Fix API connection bug in RecordedFuture-AlertImporter Playbook.", contentTypes: ["Playbook"] },
      { version: "3.2.11", date: "31-10-2024", text: "Fix API connection bug in RecordedFuture-ThreatMap-Importer Playbook, documentation improvements.", contentTypes: ["Playbook"] },
      { version: "3.2.10", date: "01-10-2024", text: "Updated install README for multiple Playbooks, added protocol check for URL enrichments in RecordedFuture-IOC_Enrichment Playbook, moved parameters from important to advanced and internal in RecordedFuture-CustomConnector.", contentTypes: ["Playbook"] },
      { version: "3.2.9", date: "23-09-2024", text: "Updated RecordedFuture-Alert-Importer Playbook improved text encoding and added utm links.", contentTypes: ["Playbook"] },
      { version: "3.2.8", date: "23-08-2024", text: "Updated RecordedFuture-Alert-Importer Playbook added text encoding and latest_event_date bugfix.", contentTypes: ["Playbook"] },
      { version: "3.2.7", date: "01-08-2024", text: "Updated Analytic rules for entity mappings.", contentTypes: ["Analytic Rule"] },
      { version: "3.2.6", date: "03-08-2024", text: "Added incident creation to RecordedFuture-Alert-Importer Playbook.", contentTypes: ["Playbook"] },
      { version: "3.2.6", date: "03-08-2024", text: "Update concurrency in RecordedFuture-IOC_Enrichment Playbook.", contentTypes: ["Playbook"] },
      { version: "3.2.5", date: "24-06-2024", text: "Added missing AMA Data Connector reference in Analytic rules.", contentTypes: ["Analytic Rule","Data Connector"] },
      { version: "3.2.4", date: "08-03-2024", text: "Change default Recurrence for pulling data in Fix parse json in RecordedFuture-ThreatMap-Importer Playbook.", contentTypes: ["Playbook"] },
      { version: "3.2.4", date: "08-03-2024", text: "Update solution description, referencing release notes.", contentTypes: [] },
      { version: "3.2.3", date: "27-02-2024", text: "Fix parsing in RecordedFuture-PlaybookAlert-Importer Playbook.", contentTypes: ["Playbook"] },
      { version: "3.2.3", date: "27-02-2024", text: "Added Recorded Future AI Summary to Alert workbook.", contentTypes: ["Workbook"] },
      { version: "3.2.3", date: "27-02-2024", text: "Added Statues to Playbook alert Workbook.", contentTypes: ["Playbook","Workbook"] },
      { version: "3.2.1", date: "08-02-2024", text: "Fix parse json in RecordedFuture-Alert-Importer Playbook.", contentTypes: ["Playbook"] },
      { version: "3.2.1", date: "08-02-2024", text: "Fixed broken links in readme.md", contentTypes: [] },
      { version: "3.2.0", date: "27-12-2023", text: "Added (Recorded Future Malware Threat Map) Workbook", contentTypes: ["Workbook"] },
      { version: "3.2.0", date: "27-12-2023", text: "Added (ThreatMapMalware-Importer) Playbook.", contentTypes: ["Playbook"] },
      { version: "3.2.0", date: "27-12-2023", text: "Added (MalwareThreatHunt-IndicatorImport) Playbook.", contentTypes: ["Playbook"] },
      { version: "3.2.0", date: "27-12-2023", text: "Fix defaults on RecordedFuture-ActorThreatHunt-IndicatorImport Playbook", contentTypes: ["Playbook"] },
      { version: "3.2.0", date: "27-12-2023", text: "Fixed description on RecordedFutureThreatHuntingDomainAllActors Analytic Rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.2.0", date: "27-12-2023", text: "Fixed description on RecordedFutureThreatHuntingHashAllActors Analytic Rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.2.0", date: "27-12-2023", text: "Added Malware endpoints to RecordedFuture-CustomConnector Playbook.", contentTypes: ["Playbook"] },
      { version: "3.2.0", date: "27-12-2023", text: "Fixed defaults on Playbook-Alert-Importer Playbook.", contentTypes: ["Playbook"] },
      { version: "3.2.0", date: "27-12-2023", text: "Updated API connection names for all Playbooks to ease API connection configuration.", contentTypes: ["Playbook"] },
      { version: "3.2.0", date: "27-12-2023", text: "Changed connectorId for Hunting Analytic Rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.2.0", date: "27-12-2023", text: "Updated documentation.", contentTypes: [] },
      { version: "3.1.1", date: "27-12-2023", text: "Minor fix, added Release Notes to Solution description.", contentTypes: [] },
      { version: "3.1.0", date: "01-12-2023", text: "Added (Recorded Future Threat Actor Map) Workbook.", contentTypes: ["Workbook"] },
      { version: "3.1.0", date: "01-12-2023", text: "Added (RecordedFuture-ThreatMap-Importer) Playbook.", contentTypes: ["Playbook"] },
      { version: "3.1.0", date: "01-12-2023", text: "Added (RecordedFuture-ActorThreatHunt-IndicatorImport) Playbook.", contentTypes: ["Playbook"] },
      { version: "3.1.0", date: "01-12-2023", text: "Added 4 Analytic Rules to be used for Recorded Future Threat Hunt.", contentTypes: ["Analytic Rule"] },
      { version: "3.1.0", date: "01-12-2023", text: "Documentation update.", contentTypes: [] },
      { version: "3.1.0", date: "01-12-2023", text: "Removed 6 deprecated Playbooks from Solution package.", contentTypes: ["Playbook"] },
      { version: "3.0.2", date: "02-11-2023", text: "Encoding Fix to the (RecordedFuture-Alert-Importer) Playbook.", contentTypes: ["Playbook"] },
      { version: "3.0.2", date: "02-11-2023", text: "Changed defaults in (RecordedFuture-Playbook-Alert-Importer).", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "26-10-2023", text: "Fix to the (RecordedFuture-ThreatIntelligenceImport) Playbook.", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "20-09-2023", text: "Added Workbooks for correlating Recorded Future and logs containing IoC of type IP, DNS, URL and Hash", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "20-09-2023", text: "Generate Markdown/HTML response for enrichment comments.", contentTypes: [] },
      { version: "3.0.0", date: "20-09-2023", text: "(Recorded Future Playbook Alerts) Playbook and Workbook for visualization.", contentTypes: ["Playbook","Workbook"] },
      { version: "3.0.0", date: "20-09-2023", text: "(Recorded Future Classic Alerts) Playbook and Workbook for visualization.", contentTypes: ["Playbook","Workbook"] },
      { version: "3.0.0", date: "20-09-2023", text: "Leveraging new API for importing threat indicators and deprecating old Playbooks.", contentTypes: ["Playbook"] },
      { version: "2.4.0", date: "29-05-2023", text: "(Sandbox URL enrichment) Playbook included in the solution.", contentTypes: ["Playbook"] },
      { version: "2.4.0", date: "29-05-2023", text: "Sandbox( of outlook attachment Playbook) provided as an example outside the solution.", contentTypes: ["Playbook"] },
      { version: "2.4.0", date: "29-05-2023", text: "Sandbox of files in Azure storage accounts provided as example outside the solution.", contentTypes: [] },
      { version: "2.4.0", date: "29-05-2023", text: "Fix to (IOC enrichment playbook) don’t report 404 (not found) as an error.", contentTypes: ["Playbook"] },
      { version: "2.3.0", date: "13-02-2023", text: "Layout improvements to the (incident enrichment Playbook).", contentTypes: ["Playbook"] },
      { version: "2.3.0", date: "13-02-2023", text: "Added Detections from collective insights to enrichment playbooks.", contentTypes: ["Playbook"] },
      { version: "2.3.0", date: "13-02-2023", text: "IncidentId and MITRE Att&ck code added to collective insights.", contentTypes: [] },
      { version: "2.3.0", date: "13-02-2023", text: "Fix for image in incident comment.", contentTypes: [] },
      { version: "2.2.2", date: "23-01-2023", text: "Fixes for all risk list import Playbooks.", contentTypes: ["Playbook"] },
      { version: "2.2.1", date: "23-12-2022", text: "Display severity for risk rules in enrichment of IOCs.", contentTypes: [] },
      { version: "2.2.1", date: "23-12-2022", text: "Sorting of risk rules, showing very malicious rules first.", contentTypes: [] },
      { version: "2.2.0", date: "14-12-2022", text: "Improvements to the (incident enrichment playbook).", contentTypes: ["Playbook"] },
      { version: "2.2.0", date: "14-12-2022", text: "Added Recorded Future links to enrichment comment.", contentTypes: [] },
      { version: "2.2.0", date: "14-12-2022", text: "Improved layout of the enrichment, adding Recorded Future logo, table layout.", contentTypes: [] },
      { version: "2.1.0", date: "20-09-2022", text: "Updated all Playbooks to use RecordedFutureV2 connector, which requires new API keys.", contentTypes: ["Playbook"] },
      { version: "2.1.0", date: "20-09-2022", text: "Added Playbooks for importing Ukraine Russia conflict risk lists.", contentTypes: ["Playbook"] },
    ],
  },
  {
    name: "Recorded Future Identity",
    entries: [
      { version: "3.2.1", date: "05-10-2026", text: "Changed boolean playbook parameters to \"true\"/\"false\" strings so they can be set when deploying from Content Hub.", contentTypes: ["Playbook"] },
      { version: "3.2.0", date: "21-07-2026", text: "Breaking change: updated data imports to use DCE/DCR instead of deprecated Data Collector API. See readme.md for migration instructions.", contentTypes: [] },
      { version: "3.1.3", date: "06-03-2026", text: "Deprecated RFI-Playbook-Alert-Importer-LAW-Sentinel in preparation for Microsoft Defender Portal. Added Analytic Rule that will handle incident creation.", contentTypes: ["Analytic Rule","Playbook"] },
      { version: "3.1.2", date: "29-04-2025", text: "Removed Get Risky User action from Playbooks due to Recorded Future can act as a authority on compromise.", contentTypes: ["Playbook"] },
      { version: "3.1.1", date: "02-04-2025", text: "Updated documentation, restructured solution and added correct paths for Playbooks.", contentTypes: ["Playbook"] },
      { version: "3.1.0", date: "10-02-2025", text: "Refactored solution to be based on Recorded Future Playbook Alerts, moved old solution to v3.0 folder.", contentTypes: ["Playbook"] },
      { version: "3.1.0", date: "10-02-2025", text: "Added new Playbooks.", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "27-08-2024", text: "Fixedhardcoded Resource Group and Analytics Workspace Name in search Playbooks.", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "15-04-2024", text: "Fixedhardcoded SubscriptionID.", contentTypes: [] },
      { version: "3.0.0", date: "15-04-2024", text: "Entra ID renaming of Playbooks and readme.", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "15-04-2024", text: "Using solution format V3", contentTypes: [] },
      { version: "3.0.0", date: "15-04-2024", text: "Change prefix on all logic app installation names from RecordedFutureIdentity to RFI due to logic app name size limitation of 64 characters.", contentTypes: [] },
    ],
  },
  {
    name: "Red Canary",
    entries: [
      { version: "3.0.0", date: "02-09-2026", text: "Added Red Canary Threat Detection (via Codeless Connector Framework) Data Connector and refreshed the Red Canary Threat Detection Analytic Rule.", contentTypes: ["Analytic Rule","Data Connector"] },
      { version: "3.0.0", date: "02-09-2026", text: "Update Red Canary publisher ID for certification.", contentTypes: [] },
      { version: "1.0.0", date: "04-03-2022", text: "Initial release with Red Canary Data Connector and Red Canary Threat Detection Analytic Rule.", contentTypes: ["Analytic Rule","Data Connector"] },
    ],
  },
  {
    name: "Red Sift",
    entries: [
      { version: "3.1.0", date: "24-11-2026", text: "Added Source Fail, API Activity and Saved View Alert event streams (Custom-RedSiftSourceFail, Custom-RedSiftApiActivity, Custom-RedSiftSavedViewAlert) and their tables (RedSiftSourceFail_CL, RedSiftApiActivity_CL, RedSiftSavedViewAlert_CL) to the CCF Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "10-04-2026", text: "Initial release with CCF Data Connector and 5 Analytic Rules", contentTypes: ["Analytic Rule","Data Connector"] },
    ],
  },
  {
    name: "RedRays SAP Security Findings",
    entries: [
      { version: "3.0.0", date: "27-10-2026", text: "Initial preview: Codeless Connector Framework (CCF) push connector for the Logs Ingestion API, eight table schemas, six assessment analytics templates with entity mappings, and a time-filtered workbook with export health. Includes descriptive rule filenames, SVG branding and light/dark previews; every rule carries MITRE ATT&CK tactics and techniques (password recovery maps to CredentialAccess / T1110), and operational heartbeat monitoring remains in the workbook.", contentTypes: ["Workbook"] },
    ],
  },
  {
    name: "ReversingLabs",
    entries: [
      { version: "3.0.2", date: "08-08-2025", text: "Updated Reversing Labs workbook with new ThreatIntelIndicators Table", contentTypes: ["Workbook"] },
      { version: "3.0.1", date: "17-07-2024", text: "What's New", contentTypes: [] },
      { version: "3.0.1", date: "17-07-2024", text: "- Playbook \\|SpectraAnalyze-EnrichNetworkEntities: New playbook that enriches network entities (IP addresses, URLs, and domain names) with data from a Spectra Analyze appliance \\|v1.0.0", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "17-07-2024", text: "- Playbook \\|SpectraIntelligence-EnrichNetworkEntities: New playbook that enriches network entities (IP addresses, URLs, and domain names) with data from Spectra Intelligence. \\|v1.0.0", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "17-07-2024", text: "- Playbook \\|SpectraAnalyze-EnrichFileHash: New playbook exmaple for enriching file hash entities with data from a Spectra Analyze apliance \\|v1.0.0", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "17-07-2024", text: "What's Changed", contentTypes: [] },
      { version: "3.0.1", date: "17-07-2024", text: "- Playbook \\|ReversingLabs-EnrichFileHash has been renamed to SpectraIntelligence-EnrichFileHash", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "09-08-2023", text: "Playbook \\|ReversingLabs-EnrichFileHash: Updated to use new TitaniumCloud Logic App connector; Added AV scan results \\|v2.0.0", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "09-08-2023", text: "Workbook \\|ReversingLabs-CapabilitiesOverview: Remove hardcoded parameter value \"ti_feed_check\"; Update indicator quality query to be more accurate for uniqueness check \\|v1.1.2", contentTypes: ["Workbook"] },
    ],
  },
  {
    name: "Ridge Security",
    alias: "RidgeSecurity",
    entries: [
      { version: "3.0.1", date: "01-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "23-10-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Risk IQ",
    alias: "RiskIQ",
    entries: [
      { version: "3.0.0", date: "13-01-2026", text: "Updating Playbooks to remove non-functional hyperlinks.", contentTypes: ["Playbook"] },
    ],
  },
  {
    name: "RSA ID Plus Admin Logs Connector",
    alias: "RSAIDPlus_AdminLogs_Connector",
    entries: [
      { version: "3.0.2", date: "24-11-2026", text: "Added Workbook for RSA ID Plus Admin Logs visibility", contentTypes: ["Workbook"] },
      { version: "3.0.1", date: "23-10-2025", text: "Updating offerId", contentTypes: [] },
      { version: "3.0.0", date: "14-10-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "RSA SecurID",
    entries: [
      { version: "3.0.1", date: "26-12-2024", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "01-08-2024", text: "Update Parser as part of Syslog migration", contentTypes: ["Parser"] },
    ],
  },
  {
    name: "Rubrik Security Cloud",
    alias: "RubrikSecurityCloud",
    entries: [
      { version: "3.5.6", date: "18-11-2026", text: "Removed the unreleased RubrikSecurityCloud CCF (Protection Status) data connector. Marked the Azure Function based Rubrik Security Cloud data connector as deprecated, with guidance to migrate to the Rubrik Security Cloud Security Events (Push) CCF data connector.", contentTypes: ["Data Connector"] },
      { version: "3.5.5", date: "26-10-2026", text: "Added support of DSPM & IR Violation events collection as part of Azure function app based dta connector, Added analytic rules and playbooks rleated DSPM & IR Violation and quarntine.", contentTypes: ["Analytic Rule","Playbook"] },
      { version: "3.5.4", date: "12-10-2026", text: "Updated Events Data table schema for CCF Connector.", contentTypes: [] },
      { version: "3.5.3", date: "03-09-2026", text: "Added RubrikCCFConnector to ingest Anomaly, Ransomware, ThreatHunt and other events data along with audit logs via webhook.", contentTypes: [] },
      { version: "3.5.2", date: "16-07-2026", text: "Added RubrikSecurityCloud CCF (Codeless Connector Framework) Data Connector for ingesting Rubrik Protection Status data into Microsoft Sentinel. Enables backup compliance monitoring, ransomware recovery assessment, and incident correlation with protection status for Azure VMs. Update python package version to resolve vulnerability", contentTypes: ["Data Connector"] },
      { version: "3.5.1", date: "05-11-2025", text: "Updated API Host Name default value in playbooks and custom connector", contentTypes: ["Playbook"] },
      { version: "3.5.0", date: "25-07-2025", text: "Added RubrikTurboThreatHunt and RubrikAdvanceThreatHunt playbooks. RubrikThreatMonitoring and RubrikCriticalAnomaly Analytic Rules also added.", contentTypes: ["Analytic Rule","Playbook"] },
      { version: "3.4.0", date: "07-04-2025", text: "Added RubrikUpdateAnomalyStatusViaIncident and RubrikUpdateAnomalyStatus playbook. Enhanced RubrikAnomalyAnalysis playbook. Added User-Agent in every API call of each playbook. Removed policy creation resources from data connector Arm template.", contentTypes: ["Data Connector","Playbook"] },
      { version: "3.3.0", date: "19-11-2024", text: "Added one new Playbook(RubrikWorkloadAnalysis) and updated the RubrikWebhookEvents Data Connector to add a new Orchestrator for Rubrik Events.", contentTypes: ["Data Connector","Playbook"] },
      { version: "3.2.1", date: "11-11-2024", text: "Fixed the issue of Custom Connector id parameter in RubrikRansomwareDiscoveryAndVmRecovery playbook.", contentTypes: ["Playbook"] },
      { version: "3.2.0", date: "24-02-2024", text: "Added 3 new Playbooks(RubrikFileObjectContextAnalysis, RubrikUserIntelligenceAnalysis, RubrikRetrieveUserIntelligenceInformation) for FileObject and User, fixed clusterLocation issue of Collect_IOC_Scan_Data adaptive card in RubrikRansomwareDiscoveryAndVmRecovery playbook and updated python packages to fix vulnerability CVE-2023-50782 of cryptography module. Enhanced Anomaly Analysis playbook and added RubrikAnomalyGenerateDownloadableLink playbook.", contentTypes: ["Playbook"] },
      { version: "3.1.0", date: "20-10-2023", text: "Updated the DataConnector code by implementing Durable Function App.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "14-07-2023", text: "Updated the title in such a way that user can identify the adaptive card based on incident.", contentTypes: [] },
    ],
  },
  {
    name: "SailPoint IdentityNow",
    alias: "SailPointIdentityNow",
    entries: [
      { version: "3.0.2", date: "16-09-2026", text: "Poller Config \"name\" updated", contentTypes: [] },
      { version: "3.0.1", date: "14-09-2026", text: "Added CCF Data Connector support with one Parser for backward compatibility and new schema for SailPoint IdentityNow events; updated Analytic Rules to use the parser alias and new connector ID", contentTypes: ["Analytic Rule","Data Connector","Parser"] },
      { version: "3.0.0", date: "28-08-2024", text: "Data Connector instruction updated", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Salem Cyber",
    alias: "SalemCyber",
    entries: [
      { version: "3.0.0", date: "14-07-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Salesforce Service Cloud",
    entries: [
      { version: "3.7.2", date: "21-10-2026", text: "Added Microsoft Defender XDR custom detections and an XDR workbook migrated from the solution's Microsoft Sentinel analytic rules and workbook; updated the Brute force attack against user credentials analytic rule custom details to reference projected output columns", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.7.1", date: "01-10-2026", text: "Promoted the Salesforce Marketing Cloud connector to GA", contentTypes: [] },
      { version: "3.7.0", date: "01-09-2026", text: "Added the Salesforce Marketing Cloud CCF connector with audit and security event ingestion, custom tables, DCR transformations, and parser aliases.", contentTypes: ["Parser"] },
      { version: "3.6.1", date: "26-08-2026", text: "Corrected the Salesforce Service Cloud parser metadata version", contentTypes: ["Parser"] },
      { version: "3.6.0", date: "18-08-2026", text: "Added Salesforce Audit Logs parser and table definitions, and updated Salesforce connector configurations.", contentTypes: ["Parser"] },
      { version: "3.5.1", date: "13-08-2026", text: "Updated Salesforce RTEM connector to include the API URL in ingested events and promote the connector to GA", contentTypes: [] },
      { version: "3.5.0", date: "23-07-2026", text: "Marked Salesforce Audit Logs connector as GA and made poller resource names unique per connection.", contentTypes: [] },
      { version: "3.4.2", date: "22-07-2026", text: "Updated SalesforceRTEM connector to use SELECT FIELDS(STANDARD) with corresponding DCR updates.", contentTypes: [] },
      { version: "3.4.1", date: "22-07-2026", text: "Added SecureConnectionStart column to Salesforce event log file CCP data connector table schema and DCR transform.", contentTypes: ["Data Connector"] },
      { version: "3.4.0", date: "26-05-2026", text: "Added new Real time event monitoring data connector with 19 event types", contentTypes: ["Data Connector"] },
      { version: "3.3.0", date: "07-05-2026", text: "Add new Salesforce Audit logs CCF Data Connector to pull SetupAuditTrails and LoginHistory logs.", contentTypes: ["Data Connector"] },
      { version: "3.2.0", date: "01-05-2026", text: "Updated CCF Data Connector to include new V3 table that includes additional fields and support for multiple domains.", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "27-04-2026", text: "Updated CCP data connector with expanded DCR, table definitions, and polling configuration", contentTypes: ["Data Connector"] },
      { version: "3.0.10", date: "23-01-2026", text: "Update the Salesforce data connector with instructions for the Salesforce Shield Event Monitoring license requirement", contentTypes: ["Data Connector"] },
      { version: "3.0.9", date: "17-11-2025", text: "Resolved bug in CCF Data Connector related to column names", contentTypes: ["Data Connector"] },
      { version: "3.0.8", date: "04-11-2025", text: "Resolved bugs in Analytic rules related to TimestampDerived field.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.7", date: "02-11-2025", text: "Updated CCF Data Connector polling config to v65.0.", contentTypes: ["Data Connector"] },
      { version: "3.0.6", date: "17-10-2025", text: "Updated KQL transformation logic to map USER_NAME to the UserEmail column instead of USER_EMAIL.", contentTypes: [] },
      { version: "3.0.5", date: "20-08-2025", text: "Moving Salesforce Service cloud CCF Data Connector to GA.", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "11-07-2025", text: "Salesforce Workbook updated with new ThreatIntelIndicators.", contentTypes: ["Workbook"] },
      { version: "3.0.3", date: "03-07-2025", text: "Added Preview tag to CCF Connector title.", contentTypes: [] },
      { version: "3.0.3", date: "03-07-2025", text: "Deprecated Function app Connector.", contentTypes: [] },
      { version: "3.0.2", date: "24-03-2025", text: "Updated Analytic rules query to use TimeStampDerived column rather than TimeGenerated.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "06-02-2025", text: "Updated timeframes for Salesforce cloud Analytic rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "05-09-2023", text: "Manual deployment instructions updated for Data Connector.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Samsung Knox Asset Intelligence",
    entries: [
      { version: "3.0.4", date: "16-10-2026", text: "Added new Analytic rule (Potential Multistage Attack Detected) & Updated Data Connector to support new events and columns.", contentTypes: ["Analytic Rule","Data Connector"] },
      { version: "3.0.2", date: "25-07-2025", text: "Updated Data Connector to support new Columns.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "28-01-2025", text: "Enhance DCR instruction steps in Data Connector & Update Analytics rules name.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "22-04-2025", text: "Initial Solution public Release.", contentTypes: [] },
    ],
  },
  {
    name: "SAP",
    entries: [
      { version: "3.5.11", date: "26-10-2026", text: "Updated \"WEBSITE_NODE_DEFAULT_VERSION\" from \"~12\" to \"~22\" in the Basic-SAPLockUser-STD and SAPCollectorRemediate-STD Playbooks deployment configurations.", contentTypes: ["Playbook"] },
      { version: "3.5.10", date: "30-06-2026", text: "Removal of Agent-based connector from solution. Zip file link redirected to SAP Business Accelerator Hub (moved from editable to configure-only release).", contentTypes: [] },
    ],
  },
  {
    name: "SAP BTP",
    entries: [
      { version: "3.2.2", date: "03-11-2026", text: "Added Microsoft Defender XDR Custom Detections and Defender XDR Workbook (SAPBTPActivity.json), and repackaged the solution using V3.1 tooling.", contentTypes: ["Workbook"] },
      { version: "3.2.1", date: "21-10-2026", text: "Improved the AVL vulnerability rule to alert on name-matched interactive XSUAA logins to apps with high or critical findings; same-space audit activity is separate context only. Lowered severity to Medium, aggregated findings per app, extended the lookback to 14 days for weekly scans, added account and vulnerability context, and used ingestion time to break equal finding timestamps where available.", contentTypes: [] },
      { version: "3.2.0", date: "28-09-2026", text: "Added SAP BTP AVL connector for SAP Application Vulnerability Report Service findings (SAPBTPAVL_CL). Added an analytic rule for critical vulnerability findings in custom apps, with incident grouping per app and subaccount. Added an \"Application Vulnerabilities\" workbook tab and a vulnerability posture KPI on the Overview tab.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.1.1", date: "22-07-2026", text: "New analytic rule: detect unaudited custom apps with login-only activity. Renamed analytic rules with SAP BTP prefix for improved discoverability.", contentTypes: ["Analytic Rule"] },
      { version: "3.1.0", date: "08-06-2026", text: "Reworked BTP Cloud Integration artifact deployment rule to use audit.configuration events with richer artifact, actor, and tenant context", contentTypes: [] },
      { version: "3.0.12", date: "29-12-2025", text: "Updated grid view UI with new subaccount onboarding properties", contentTypes: [] },
      { version: "3.0.11", date: "29-12-2025", text: "Added queryWindowDelayInMin for SAP log delays and included the SAP CIS analytic rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.10", date: "03-10-2025", text: "Resolves data connector duplicate handle pagination errors", contentTypes: ["Data Connector"] },
      { version: "3.0.9", date: "02-09-2025", text: "Connector UI fix", contentTypes: [] },
      { version: "3.0.8", date: "03-12-2024", text: "Removal of Function App data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.7", date: "24-07-2024", text: "Updated BAS malware rule after changes in source message format", contentTypes: [] },
      { version: "3.0.6", date: "23-07-2024", text: "Resolves ContentTemplateNotFound error for CCP", contentTypes: [] },
      { version: "3.0.5", date: "15-07-2024", text: "Remove data source mappings for deprecated function app connector", contentTypes: [] },
      { version: "3.0.4", date: "11-07-2024", text: "Move codeless connector to GA and deprecated function app connector", contentTypes: [] },
      { version: "3.0.3", date: "21-06-2024", text: "Fixes issue with data connector TokenEndpoint query parameter", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "21-03-2024", text: "Fix data connector version mismatch", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "19-03-2024", text: "Add data connector based on CCP with support for multiple subaccounts", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "SAP ETD Cloud",
    entries: [
      { version: "3.0.5", date: "29-05-2026", text: "Added two telemetry-tampering analytic rules: overall SAP ETD feed silence (1h) and per-SAP-system (SID) silence (2h grace, 7d baseline), mapped to T1562 / Defense Evasion", contentTypes: ["Analytic Rule"] },
      { version: "3.0.4", date: "16-04-2026", text: "Added Users entity expansion to Alerts for email correlation", contentTypes: [] },
      { version: "3.0.3", date: "11-09-2025", text: "Investigations API Connector added", contentTypes: [] },
      { version: "3.0.2", date: "24-06-2025", text: "Data connector polling window reduced", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "31-03-2025", text: "SAP OData entity change from TriggeringEvents to new NormalizedTriggeringEvents", contentTypes: [] },
      { version: "3.0.0", date: "17-02-2025", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "SAP LogServ",
    entries: [
      { version: "3.0.5", date: "20-07-2026", text: "Routes SAP LogServ standard logs to Microsoft standard and ASIM tables, updates HANA detections to use Syslog, and improves connector coverage and fallback handling.", contentTypes: [] },
      { version: "3.0.4", date: "11-08-2025", text: "Connector UI updates", contentTypes: [] },
      { version: "3.0.3", date: "17-07-2025", text: "Observability Workbook added", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "25-06-2025", text: "Analytic Rules for HANA DB added", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "09-04-2025", text: "Retention setting dropped from table to default to LogAnalytics ws default", contentTypes: [] },
      { version: "3.0.0", date: "17-02-2025", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "SAP S4 Cloud Public Edition",
    entries: [
      { version: "3.0.3", date: "01-04-2026", text: "preview tag remove, UI update", contentTypes: [] },
      { version: "3.0.2", date: "30-10-2025", text: "DCR transform updates", contentTypes: [] },
      { version: "3.0.1", date: "16-10-2025", text: "DCR transform updates", contentTypes: [] },
      { version: "3.0.0", date: "06-10-2025", text: "Initial release", contentTypes: [] },
    ],
  },
  {
    name: "Security Threat Essential Solution",
    alias: "SecurityThreatEssentialSolution",
    entries: [
      { version: "3.2.2", date: "28-10-2026", text: "Added 7 Defender XDR Custom Detections (PossibleAiTMPhishingAttemptAgainstAAD, Threat_Essentials_Mail_redirect_via_ExO_transport_rule, Threat_Essentials_MultipleAdmin_membership_removals_from_NewAdmin, Threat_Essentials_NRT_UseraddedtoPrivilgedGroups, Threat_Essentials_TimeSeriesAnomaly-MultiVendor_DataExfiltration, Threat_Essentials_TimeSeriesAnomaly_Mass_Cloud_Resource_Deletions, and Threat_Essentials_UserAssignedPrivilegedRole).", contentTypes: [] },
      { version: "3.0.3", date: "05-06-2024", text: "Added missing AMA Data Connector reference in Analytic Rule", contentTypes: ["Analytic Rule","Data Connector"] },
      { version: "3.0.2", date: "18-03-2024", text: "Tagged for dependent solutions for deployment", contentTypes: [] },
      { version: "3.0.1", date: "10-11-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID.", contentTypes: [] },
      { version: "3.0.0", date: "06-07-2023", text: "Updating Analytic rule query for KQL failure", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "SecurityBridge App",
    entries: [
      { version: "3.2.1", date: "22-09-2025", text: "adding SecurityBridge_CL table", contentTypes: [] },
      { version: "3.2.0", date: "15-07-2025", text: "adding push API data connector", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "12-02-2025", text: "Adjusted contact and support", contentTypes: [] },
      { version: "3.0.1", date: "07-01-2025", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "08-08-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "SecurityScorecard Cybersecurity Ratings",
    entries: [
      { version: "3.0.1", date: "03-11-2026", text: "Updated the X-SSC-Application-Version request header sent by the CCF Data Connectors from 1.0 to 3.0, so SecurityScorecard can identify traffic from the 3.0 integration.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "07-08-2026", text: "Migrated the Ratings, Factor, and Issue Data Connectors to the Codeless Connector Framework (CCF), removing the need for an Azure Function App deployment.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "07-08-2026", text: "Added multi-instance support: each connector uses a DataConnectorsGrid and ContextPane, so one independently-managed connection can be created per SecurityScorecard portfolio, scoped server-side by Portfolio ID.", contentTypes: [] },
      { version: "3.0.0", date: "07-08-2026", text: "Added an optional own-company \"My Scorecard\" domain to ingest your own organization's scores alongside portfolio companies.", contentTypes: [] },
      { version: "3.0.0", date: "07-08-2026", text: "Ingest real dated score, factor, and issue history, enriched with company industry.", contentTypes: [] },
      { version: "3.0.0", date: "07-08-2026", text: "Marked the legacy Python Function App Data Connectors as deprecated. They are retained in the solution, not removed, so existing deployments continue to work.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "07-08-2026", text: "Added Parsers that unify legacy (*_CL) and CCF (*History_CL) data for backward compatibility.", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "07-08-2026", text: "Updated the Workbook to query through the new parsers.", contentTypes: ["Workbook","Parser"] },
      { version: "2.0.0", date: "01-10-2022", text: "Solution release with three Azure Function App data connectors (Ratings, Factor, Issue) and the SecurityScorecard workbook.", contentTypes: ["Data Connector","Workbook"] },
    ],
  },
  {
    name: "Semperis Directory Services Protector",
    entries: [
      { version: "3.0.2", date: "23-04-2025", text: "Updated Analytical Rule and Parser", contentTypes: ["Analytic Rule","Parser"] },
      { version: "3.0.1", date: "28-03-2025", text: "Removed duplicate query and fixed query in Workbook SemperisDSPSecurityIndicators.", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "18-03-2025", text: "Fixed correct function name in Workbook SemperisDSPSecurityIndicators.", contentTypes: ["Workbook"] },
    ],
  },
  {
    name: "Semperis Lightning",
    alias: "SemperisLightning",
    entries: [
      { version: "3.1.1", date: "15-10-2026", text: "Moved the Codeless Connector Framework (CCF) data connector from Preview to General Availability.", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "01-09-2026", text: "Added a Codeless Connector Framework (CCF) data connector alongside the existing Function App connector, letting customers use either or both to ingest Semperis Lightning data.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "23-03-2026", text: "Initial Solution Release. Added Semperis Lightning Connector", contentTypes: [] },
    ],
  },
  {
    name: "Senserva Pro",
    alias: "SenservaPro",
    entries: [
      { version: "3.0.0", date: "11-11-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID.", contentTypes: [] },
    ],
  },
  {
    name: "Sentinel SOAR Essentials",
    alias: "SentinelSOARessentials",
    entries: [
      { version: "3.2.2", date: "29-10-2026", text: "Migrated 3 Workbooks (AutomationHealth, SecurityOperationsEfficiency, IncidentTasksWorkbook) to Microsoft Defender XDR and updated the solution package to V3.1.", contentTypes: ["Workbook"] },
      { version: "3.0.8", date: "05-03-2026", text: "Enhanced the *Incident-Trigger-Entity-Analyzer* Playbook with intelligent user identifier detection (objectGuid, aadUserId, UPN, and Name+UPNSuffix) for reliable user resolution, and added handling to skip and comment on incidents when no valid user identifier is present.", contentTypes: ["Playbook"] },
      { version: "3.0.7", date: "13-01-2026", text: "Removed the redundant *IncidentOverview* workbook from SentinelSOAREssentianls", contentTypes: ["Workbook"] },
      { version: "3.0.6", date: "24-12-2025", text: "Added new playbooks for the incident alerting.", contentTypes: ["Playbook"] },
      { version: "3.0.5", date: "11-12-2025", text: "Updated the lookback value to 7 days across all three Logic Apps and Renamed the Logic App title to \"URL Trigger Entity Analyzer\".", contentTypes: [] },
      { version: "3.0.4", date: "17-11-2025", text: "Added new playbooks for the Sentinel SentinelSOARessentials solution.", contentTypes: ["Playbook"] },
      { version: "3.0.3", date: "30-05-2025", text: "This upgrade focused on improving Playbook functionality, updating documentation, and refining deployment parameters.", contentTypes: ["Playbook"] },
      { version: "3.0.2", date: "26-10-2023", text: "Changes for rebranding from Microsoft 365 Defender to Microsoft Defender XDR.", contentTypes: [] },
      { version: "3.0.1", date: "11-08-2023", text: "Updated timeContextFromParameter with TimeRange in the Workbook template.", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "17-07-2023", text: "Updated Workbook template to remove unused variables.", contentTypes: ["Workbook"] },
    ],
  },
  {
    name: "SentinelOne",
    entries: [
      { version: "3.2.3", date: "11-11-2026", text: "Updated Analytic Rules, XDR Detections, and Parser and repackaged Solution", contentTypes: ["Analytic Rule","Parser"] },
      { version: "3.2.2", date: "03-11-2026", text: "Added XDR Detections and XDR Workbooks and repackaged Solution for Defender XDR migration", contentTypes: ["Workbook"] },
      { version: "3.1.4", date: "28-09-2026", text: "Removed the deprecated SentinelOne Azure Function Data Connector from the solution package", contentTypes: ["Data Connector"] },
      { version: "3.1.3", date: "25-08-2026", text: "Fixed the SentinelOne parser to restore ActivityType and CCF records while preserving SentinelOne V2 alerts", contentTypes: ["Parser"] },
      { version: "3.1.2", date: "17-08-2026", text: "Fix V2 parser type mismatch and fallback.", contentTypes: ["Parser"] },
      { version: "3.1.1", date: "10-08-2026", text: "Advanced SentinelOne V2 (via Codeless Connector Framework) Data Connector from Public Preview to Global Availability and added the AlertDescription field to the alerts stream", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "01-07-2026", text: "Added new SentinelOne V2 (via Codeless Connector Framework) Data Connector (ingests alerts via the GraphQL API)", contentTypes: ["Data Connector"] },
      { version: "3.0.10", date: "03-06-2026", text: "Updated CCP Data Connector to support multiple instances (multi-connection) for MSSP scenarios", contentTypes: ["Data Connector"] },
      { version: "3.0.9", date: "14-04-2026", text: "Deprecate SentinelOne (using Azure Function)", contentTypes: [] },
      { version: "3.0.8", date: "24-03-2026", text: "Rename CCF solution to SentinelOne (via Codeless Connector Framework)", contentTypes: [] },
      { version: "3.0.7", date: "09-01-2026", text: "Updated broken URL and bumped the SentinelOne solution version", contentTypes: [] },
      { version: "3.0.6", date: "10-02-2025", text: "Advancing CCP Data Connector from Public preview to Global Availability.", contentTypes: ["Data Connector"] },
      { version: "3.0.5", date: "20-01-2025", text: "Updated \"Sentinel One - Agent uninstalled from multiple hosts\" Analytic Rule with ActivityType", contentTypes: ["Analytic Rule"] },
      { version: "3.0.4", date: "15-01-2025", text: "Added older Function app Data Connector again to SOlution until final deprecation of Function app happens", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "12-12-2024", text: "Added new CCP Data Connector and Updated Parser", contentTypes: ["Data Connector","Parser"] },
      { version: "3.0.2", date: "11-09-2024", text: "Updated the python runtime version to 3.11 in Data Connector Function App", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "03-05-2024", text: "Repackaged for Parser issue fix", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "28-07-2023", text: "Bug fixes in API version.", contentTypes: [] },
    ],
  },
  {
    name: "Seraphic Security",
    alias: "SeraphicSecurity",
    entries: [
      { version: "3.0.0", date: "09-04-2026", text: "Upgraded to v3 content schema: contentPackages pattern, polling v3.0 with health check and LinkHeader paging, IsConnectedQuery connectivity, API version 2023-02-01, fixed author email typo", contentTypes: [] },
      { version: "2.0.0", date: "17-11-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Service Now CMDB",
    alias: "ServiceNowCMDB",
    entries: [
      { version: "3.0.1", date: "08-10-2026", text: "Promoted the ServiceNow CMDB CCF Data Connector to general availability.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "03-08-2026", text: "Created a Data Connector for ServiceNow CMDB CCF Container with Asset Management, Configuration Items, Computer CIs, Server CIs, and CI Relationships data streams.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Servicenow",
    entries: [
      { version: "3.2.2", date: "20-04-2026", text: "Repackaged the Solution to V3.1 version 3.2.2 and added Marketplace trackingId in SolutionMetadata.json.", contentTypes: [] },
      { version: "3.0.0", date: "11-07-2023", text: "Initial Solution Package with Playbooks.", contentTypes: ["Playbook"] },
    ],
  },
  {
    name: "ServiceNow TISC",
    entries: [
      { version: "3.0.0", date: "15-01-2025", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Sevco Security",
    alias: "SevcoSecurity",
    entries: [
      { version: "3.0.0", date: "18-07-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Shodan",
    entries: [
      { version: "3.2.2", date: "20-04-2026", text: "Repackaged the Solution to V3.1 version 3.2.2 and added Marketplace trackingId in SolutionMetadata.json.", contentTypes: [] },
      { version: "3.0.0", date: "11-07-2023", text: "Initial Solution Package with Playbooks.", contentTypes: ["Playbook"] },
    ],
  },
  {
    name: "SIGNL4",
    entries: [
      { version: "3.0.1", date: "24-07-2026", text: "Minor text changes.", contentTypes: [] },
      { version: "3.0.0", date: "02-06-2025", text: "This version introduces several updates to the SIGNL4 solution for Microsoft Sentinel, focusing on improving metadata, updating templates, and enhancing descriptions for better clarity and functionality.", contentTypes: [] },
    ],
  },
  {
    name: "Silent Push",
    alias: "SilentPush",
    entries: [
      { version: "3.2.0", date: "01-12-2026", text: "Feeds data connector now supports multiple feeds: add each feed export from the connector page (one poller per feed, all writing to SLP_Feeds_CL). Data source is now required.", contentTypes: ["Data Connector"] },
      { version: "3.1.3", date: "23-11-2026", text: "Fixed the data connector error \"total retention 30 is smaller than the retention 90\" (the table now uses the workspace retention). Fixed \"Create playbook\" errors for the Full playbooks. SLP_Feeds_CL numeric, boolean and date columns now use proper types.", contentTypes: ["Data Connector","Playbook"] },
      { version: "3.1.2", date: "10-11-2026", text: "Feeds data connector now polls once every 24 hours. Fixed the Marketplace install error about an empty location. Export playbooks no longer use a fixed export: choose the export_category and file_name in the Export action before enabling.", contentTypes: ["Data Connector","Playbook"] },
      { version: "3.1.1", date: "04-11-2026", text: "Added custom connector \"deploy it first\" link. Fixed errors when creating the Full playbooks from templates.", contentTypes: ["Playbook"] },
      { version: "3.1.0", date: "16-09-2026", text: "Added SilentPush Feeds Data Connector (Codeless/CCP) to ingest Silent Push threat-intel feed exports into SLP_Feeds_CL.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "20-08-2026", text: "Initial solution release.", contentTypes: [] },
    ],
  },
  {
    name: "Silverfort",
    entries: [
      { version: "3.1.0", date: "12-10-2026", text: "Added 16 Silverfort incident analytic rules and fixed Account entity mapping in four existing rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "02-06-2026", text: "Minor Doc Update", contentTypes: [] },
      { version: "3.0.0", date: "13-09-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "SINEC Security Guard",
    entries: [
      { version: "3.0.0", date: "12-11-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Slack Audit",
    alias: "SlackAudit",
    entries: [
      { version: "3.2.2", date: "20-04-2026", text: "Migrated Analytic Rules and Workbooks to Defender XDR Custom Detections and Workbooks and packaged with V3.1.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.6", date: "29-05-2025", text: "Updated the Analytic Rules, Hunting Queries and Workbook", contentTypes: ["Analytic Rule","Hunting Query","Workbook"] },
      { version: "3.0.5", date: "12-12-2025", text: "Updated the Parser yaml file.", contentTypes: ["Parser"] },
      { version: "3.0.4", date: "28-07-2025", text: "Removed Deprecated Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "30-06-2025", text: "Moving CCF Data Connector to GA.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "30-05-2025", text: "Preview tag added to CCF Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "24-04-2025", text: "Migrated the Function app Connector to CCP Data Connector and Updated the Parser.", contentTypes: ["Data Connector","Parser"] },
      { version: "3.0.0", date: "23-08-2023", text: "Manual deployment instructions updated for Data Connector & Convert Parser from text to yaml.", contentTypes: ["Data Connector","Parser"] },
    ],
  },
  {
    name: "SlashNext",
    entries: [
      { version: "3.0.0", date: "17-12-2024", text: "Modified the Phishing Investigation application in Data Connector Function App.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "17-12-2024", text: "Added new Playbook Phishing Incident Investigation.", contentTypes: ["Playbook"] },
    ],
  },
  {
    name: "SlashNext SIEM",
    entries: [
      { version: "3.1.0", date: "10-07-2024", text: "Integrated API for detailed data", contentTypes: [] },
      { version: "3.0.0", date: "25-04-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Snowflake",
    entries: [
      { version: "3.2.5", date: "04-12-2026", text: "Added PAT (default), interactive Snowflake OAuth, and Microsoft Entra External OAuth authentication choices to the CCF Data Connector, with unattended provisioning and credential-rotation guidance.", contentTypes: ["Data Connector"] },
      { version: "3.2.4", date: "29-11-2026", text: "Corrected the CCF Data Connector OAuth redirect URI to the documented portal.azure.com host", contentTypes: ["Data Connector"] },
      { version: "3.2.3", date: "20-11-2026", text: "Migrated to Snowflake OAuth", contentTypes: [] },
      { version: "3.2.2", date: "21-10-2026", text: "Migrated Analytic Rules to Microsoft Defender XDR Custom Detections (XDR Detections) and the Workbook to an XDR Workbook; fixed EventType field in 2 login-failure Analytic Rules (LoginEventType).", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.2.0", date: "22-09-2026", text: "Added V3 Snowflake tables for nested ingestion.", contentTypes: [] },
      { version: "3.1.0", date: "04-08-2026", text: "Updated CCF Data Connector to fix pagination and migrate to V2 tables", contentTypes: ["Data Connector"] },
      { version: "3.0.9", date: "03-02-2026", text: "Updated the analytic rule query.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.8", date: "22-12-2025", text: "Added a 120‑minute ingestion delay for the Snowflake connector and updated the parser KQL to surface accurate start/end timestamps.", contentTypes: ["Parser"] },
      { version: "3.0.7", date: "10-12-2025", text: "Resolved bug in CCF Data Connector related to Output stream for Snowflake tables.", contentTypes: ["Data Connector"] },
      { version: "3.0.6", date: "20-11-2025", text: "Resolved bug in CCF Data Connector related to SQL queries", contentTypes: ["Data Connector"] },
      { version: "3.0.5", date: "13-10-2025", text: "Updated Parser to support function app table", contentTypes: ["Parser"] },
      { version: "3.0.4", date: "23-09-2025", text: "Updated parser to extend the normalized fields, and updated Analytic Rules, Workbooks to use CCF connector fields.", contentTypes: ["Analytic Rule","Workbook","Parser"] },
      { version: "3.0.3", date: "09-09-2025", text: "Updated DCR and Poller to prevent redundant data ingestion, improve pagination and handle connection interruptions for Snowflake CCF connector", contentTypes: [] },
      { version: "3.0.2", date: "20-08-2025", text: "Moving Snowflake CCF Data Connector to GA.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "26-05-2025", text: "Migrated the Function app connector to CCP Data Connector and Updated Parser", contentTypes: ["Data Connector","Parser"] },
      { version: "3.0.0", date: "31-08-2023", text: "Manual deployment instructions updated for Data Connector & Convert Parser from text to Yaml", contentTypes: ["Data Connector","Parser"] },
    ],
  },
  {
    name: "SOC Handbook",
    entries: [
      { version: "3.2.3", date: "06-11-2026", text: "Updated the *AzureSentinelCost* Workbook (version 1.6.0) and corresponding Defender XDR Workbook with default-on Help tips, read-only retention planning, clearer cost and eligibility guidance, accurate partial-window usage allocation, UTC-day grant caps, and improved data-lake and commitment-tier estimates.", contentTypes: ["Workbook"] },
      { version: "3.2.2", date: "20-04-2026", text: "Added Defender XDR Workbooks (*AnomaliesVisualization*, *AttackSurfaceReduction*, *AzureSentinelCost*, *AzureSentinelSecurityAlerts*, *IntsightsIOCWorkbook*, *MITREAttack*, and *SecurityOperationsEfficiency*) and repackaged Solution with V3.1.", contentTypes: ["Workbook"] },
      { version: "3.0.8", date: "31-08-2026", text: "Reorganized *AzureSentinelCost* Workbook into collapsible sections and added Free Sentinel Data, Retention, Commitment Tier, and Data Lake cost estimates. Charts now scale their time grain to the selected range, license grants are prorated per interval, the commitment tier recommendation is withheld with a countdown until 31 days of data are available, and Logic App scoping was corrected to use explicit resource IDs.", contentTypes: ["Workbook"] },
      { version: "3.0.7", date: "21-07-2026", text: "Fixed bugs in *AnalyticsEfficiency* Workbook (typo fixes, added MITRE ATT&CK tactics, removed hardcoded timeContext overrides), rebranded 'Azure Sentinel' to 'Microsoft Sentinel' across *SentinelCentral*, *AzureSentinelSecurityAlerts*, and *AnalyticsEfficiency* Workbooks, fixed layout issues in *IntsightsIOCWorkbook*, and updated *MITREAttack* Workbook tactic mappings.", contentTypes: ["Workbook"] },
      { version: "3.0.6", date: "13-01-2026", text: "Updated *IncidentOverview* Workbook to correct the incident render issue by using ProviderIncidentId with IncidentNumber", contentTypes: ["Workbook"] },
      { version: "3.0.5", date: "24-09-2025", text: "Updated *SecurityOperationsEfficiency* to fix Mean time to triage", contentTypes: [] },
      { version: "3.0.4", date: "22-04-2025", text: "Updated *Azure to Sentinel Cost* - Workbook.", contentTypes: ["Workbook"] },
      { version: "3.0.3", date: "28-11-2023", text: "Changes for rebranding from Azure Active Directory to Microsoft Entra ID.", contentTypes: [] },
      { version: "3.0.2", date: "21-11-2023", text: "Updated SecurityOperationsEfficiency Workbook to run the query on \"set in query\".", contentTypes: ["Workbook"] },
      { version: "3.0.1", date: "14-07-2023", text: "Updated Workbook to correctly get the drop down for Subscription and Workspace.", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "07-07-2023", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "SOC Prime CCF",
    entries: [
      { version: "3.0.1", date: "16-02-2026", text: "New Analytic Rules were added.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "24-11-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "SOC Process Framework",
    alias: "SOC-Process-Framework",
    entries: [
      { version: "3.2.3", date: "07-12-2026", text: "Updated dead Technical Resources links in the SOCProcessFramework Workbook and updated the V3.1 solution package.", contentTypes: ["Workbook"] },
      { version: "3.2.2", date: "20-10-2026", text: "Migrated 4 Workbooks to Microsoft Defender XDR and updated the solution package to V3.1.", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "10-07-2025", text: "Updates to the playbook description, prerequisites, and post-deployment instructions, as well as adjustments to variable naming conventions for consistency .", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "24-07-2023", text: "Update Table markdown from \" : \" to \" - \" in SOCProcessFramework Workbook .", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "12-07-2023", text: "Correction of Logo in the solution.", contentTypes: [] },
    ],
  },
  {
    name: "SOC Radar",
    alias: "SOCRadar",
    entries: [
      { version: "3.0.2", date: "18-12-2026", text: "Fixed Content Hub install of SOCRadar-Alarm-Import and SOCRadar-Alarm-Sync playbooks (removed utcNow()-based triggerStartTime parameters that caused InvalidTemplate); playbooks updated to 1.0.1 (template version tags, release notes, metadata, custom table descriptions); regenerated package with the V3 tool (incident API URLs resolve correctly, solution dependencies listed).", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "17-06-2026", text: "Version bump to align the published package with the catalog; no template or playbook logic changes.", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "26-02-2026", text: "Initial release.", contentTypes: [] },
    ],
  },
  {
    name: "SonicWall Cloud Secure Edge",
    entries: [
      { version: "3.1.0", date: "01-12-2026", text: "Connector reads events from the new CSE API response format (data.events); reconnect the connector after upgrading. Records with no event ID are no longer stored. Connector no longer in preview. Workbook 1.3.0, a new hunting query, and two updated analytic rules.", contentTypes: ["Analytic Rule","Hunting Query","Workbook"] },
      { version: "3.0.0", date: "17-11-2026", text: "Initial solution release: CCF connector, CSEEvents parser, workbook, 7 analytic rules, and 6 hunting queries.", contentTypes: ["Analytic Rule","Hunting Query","Workbook","Parser"] },
    ],
  },
  {
    name: "SonicWall Firewall",
    entries: [
      { version: "3.1.2", date: "28-11-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.1.1", date: "27-06-2024", text: "OMS Data Connector Migration", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "29-03-2024", text: "Addition of new content, including ASIM Network Session and Web Session parsers, Analytic Rules, Hunting Queries, and a Workbook.", contentTypes: ["Analytic Rule","Hunting Query","Workbook","Parser"] },
      { version: "3.0.0", date: "18-09-2023", text: "Addition of new SonicWall Firewall AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Sophos Endpoint Protection",
    entries: [
      { version: "3.2.2", date: "20-04-2026", text: "Repackaged the Solution to V3.1 version 3.2.2 and updated Data Connector documentation links.", contentTypes: ["Data Connector"] },
      { version: "3.0.8", date: "14-04-2026", text: "Deprecate Sophos Endpoint Protection (using Azure Function)", contentTypes: [] },
      { version: "3.0.7", date: "24-03-2026", text: "Sophos Endpoint Protection (via Codeless Connector Platform)", contentTypes: [] },
      { version: "3.0.6", date: "23-10-2025", text: "Updated the solution to be compatible with tool changes for the connection name.", contentTypes: [] },
      { version: "3.0.5", date: "21-08-2024", text: "Data Connector [Sophos Endpoint Protection (using REST API)] Globally Available", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "01-07-2024", text: "Update files for CCP Connector to fix the connectivity", contentTypes: [] },
      { version: "3.0.3", date: "25-04-2024", text: "Repackaged for parser issue with old names", contentTypes: ["Parser"] },
      { version: "3.0.2", date: "12-04-2024", text: "Repackaged for parser fix in solution package", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "12-03-2024", text: "Updated Sophos Endpoint Function App and Parser", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "12-03-2024", text: "Added new CCP Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "14-08-2023", text: "Manual deployment instructions updated for Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Sophos XG Firewall",
    entries: [
      { version: "3.2.2", date: "21-10-2026", text: "Added Defender XDR Custom Detections for both Analytic Rules and a Defender XDR Workbook (Sentinel to XDR migration)", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.2", date: "05-10-2026", text: "Fixed an issue related to the API version", contentTypes: [] },
      { version: "3.0.1", date: "09-12-2024", text: "Removed Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "01-08-2024", text: "Update Parser as part of Syslog migration Deprecating Data Connectors", contentTypes: ["Data Connector","Parser"] },
    ],
  },
  {
    name: "SOX IT Compliance",
    entries: [
      { version: "3.2.2", date: "01-11-2026", text: "Migrated 1 Workbook (SOXITCompliance.json) to Defender XDR (XDR Workbooks/SOXITCompliance.json) and repackaged solution to v3.2.2.", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "11-12-2025", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Speculus Threat Intelligence",
    entries: [
      { version: "3.0.0", date: "28-07-2026", text: "Initial release: CCF TAXII 2.1 poller data connector, Speculus_Indicators_CL custom table + DCR, 3 analytics rules, and pb-speculus-incident-enrichment playbook (on-demand IP entity lookup against the Speculus REST API, posted as an incident comment)", contentTypes: ["Data Connector","Playbook"] },
    ],
  },
  {
    name: "Spikerz",
    entries: [
      { version: "3.0.0", date: "14-12-2026", text: "Initial release. Adds the Spikerz CCF Push Data Connector, which ingests Spikerz alerts into Spikerz_Alerts_CL, security activity logs into Spikerz_ActivityLogs_CL and workspace audit logs into Spikerz_AuditLogs_CL through the Azure Monitor Logs Ingestion API, together with 13 Analytic Rules, 5 Hunting Queries and a Workbook.", contentTypes: ["Analytic Rule","Hunting Query","Data Connector","Workbook"] },
    ],
  },
  {
    name: "Spur",
    entries: [
      { version: "3.0.0", date: "11-05-2026", text: "Initial Solution Release.", contentTypes: [] },
      { version: "3.0.0", date: "11-05-2026", text: "Logo Fixed.", contentTypes: [] },
    ],
  },
  {
    name: "SpyCloud Enterprise Protection",
    entries: [
      { version: "3.0.1", date: "18-07-2024", text: "Fixed Invalid Analytic Rule SpyCloudEnterpriseProtectionMalwareRule.yaml", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "12-09-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "SpyCloud Enterprise Protection CCF",
    entries: [
      { version: "3.0.2", date: "17-12-2026", text: "Corrected solution identity (publisherId/offerId) to match the Partner Center offer. Fixes \"content template not found\" error when connecting the data connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "28-08-2026", text: "Reliability and deployment fixes across ingestion, analytics, and playbooks. Added severity-30 Identity Access Records analytic rule. Removed unnecessary Automation Rules and related configurations. Standardized solution naming and support details.", contentTypes: ["Analytic Rule","Playbook"] },
      { version: "3.0.0", date: "09-06-2026", text: "Initial CCF-based release. SpyCloud Watchlist and Breach Catalog CCF data connector (Compass daily feed included), two built-in analytic rules (AR_Breached_Users_20, AR_malware_25), two KQL parsers (get_Spycloud_enriched_data, get_spycloud_compass_data), MDE Automation playbook, and Conditional Access playbook.", contentTypes: ["Analytic Rule","Data Connector","Playbook","Parser"] },
    ],
  },
  {
    name: "Squadra Technologies SecRmm",
    entries: [
      { version: "3.2.2", date: "09-12-2026", text: "Replaced the Data Connector with a Codeless Connector Framework (CCF) Push connector that uses the Logs Ingestion API (supports Microsoft Sentinel data lake). The previous Azure Function / HTTP Data Collector API connector is no longer part of the solution. Updated the Workbook: tabs for charts, all events, writes, online/offline, devices, authorization failures, administration changes, encryption, models and users; time range, computer and user filters; fixed the Microsoft Defender query.", contentTypes: ["Data Connector","Workbook"] },
      { version: "3.0.0", date: "15-11-2025", text: "Added Analytical Rule", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "Squid Proxy",
    alias: "SquidProxy",
    entries: [
      { version: "3.0.2", date: "16-05-2025", text: "Optimized Parser for improved performance and parsing accuracy", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "16-12-2024", text: "Removed Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "12-08-2024", text: "Deprecating Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Stealth Talk",
    alias: "StealthTalk",
    entries: [
      { version: "3.0.0", date: "13-05-2026", text: "Initial public release with the StealthTalk data connector, 4 analytic rules, 3 hunting queries, ASIM Authentication parsers, workbook, and Teams playbook.", contentTypes: ["Analytic Rule","Hunting Query","Data Connector","Playbook","Workbook","Parser"] },
    ],
  },
  {
    name: "Strato Secure",
    alias: "StratoSecure",
    entries: [
      { version: "3.0.0", date: "01-06-2026", text: "Initial release. 6 analytic rules (SAST/SCA/API/Compliance correlation), 3 workbooks (Executive, SOC, API Inventory), 7 playbooks (Jira, ADO, Teams, Assign, Exception, Close, Escalate), 8 watchlists, 5 custom DCR tables. Compliance evidence for PCI-DSS 4.0, CNBV Art.115Bis4, SBP Acuerdo 011-2018. PR quality gates for GitHub and Azure DevOps. BYO Azure OpenAI support.", contentTypes: ["Analytic Rule","Playbook","Workbook"] },
    ],
  },
  {
    name: "Strider Shield",
    entries: [
      { version: "3.0.0", date: "28-04-2026", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Styx Intelligence",
    entries: [
      { version: "3.0.0", date: "14-04-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Symantec Endpoint Protection",
    entries: [
      { version: "3.2.2", date: "28-10-2026", text: "Added Defender XDR Detections and XDR Workbooks and updated Analytical Rules", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.5", date: "13-01-2025", text: "Removed Custom Entity mappings from Analytic rules", contentTypes: ["Analytic Rule"] },
      { version: "3.0.4", date: "17-12-2024", text: "Removed Deprecated Data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "01-08-2024", text: "Update Parser as part of Syslog migration", contentTypes: ["Parser"] },
      { version: "3.0.2", date: "26-04-2024", text: "Repackaged for fix on parser in maintemplate to have old parsername and parentid", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "18-04-2024", text: "Repackaged for fix in parser in maintemplate", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "15-04-2024", text: "Updated Parser SymantecEndpointProtection.yaml to automatic update applicable logs", contentTypes: ["Parser"] },
    ],
  },
  {
    name: "Symantec ProxySG",
    alias: "SymantecProxySG",
    entries: [
      { version: "3.2.2", date: "28-10-2026", text: "Added Defender XDR custom detections and XDR Workbooks, and updated Analytic Rules connector schema", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.3", date: "20-01-2025", text: "Removed Custom Entity mappings from Analytic rules", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "24-12-2024", text: "Removed Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "01-08-2024", text: "Update Parser as part of Syslog migration", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "06-11-2023", text: "Modified the Data Connector with improved onboarding instructions and Optimized the Parser to process the logs with improved performance", contentTypes: ["Data Connector","Parser"] },
    ],
  },
  {
    name: "Symantec VIP",
    entries: [
      { version: "3.2.2", date: "28-10-2026", text: "Migrated Analytic Rules and Workbooks to Defender XDR and repackaged with V3.1.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.2", date: "20-01-2025", text: "Removed Custom Entity mappings from Analytic rules", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "31-12-2024", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "01-08-2024", text: "Update Parser as part of Syslog migration and deprecate Data connectors", contentTypes: ["Data Connector","Parser"] },
    ],
  },
  {
    name: "Synqly Integration Connector",
    alias: "SynqlyIntegrationConnector",
    entries: [
      { version: "3.0.1", date: "26-08-2026", text: "Added support for AgentEvent, AlertEvent, and Asset schemas, expanding the connector to 13 ASIM schema types, and added an optional Synqly Alert Event analytics rule template.", contentTypes: [] },
      { version: "3.0.0", date: "20-02-2026", text: "Initial Solution release supporting ingestion of 10 ASIM event types directly to built-in ASIM tables.", contentTypes: [] },
    ],
  },
  {
    name: "Syslog",
    entries: [
      { version: "3.2.3", date: "25-10-2026", text: "Inlined let DomainList = dynamic([...]) into where Domain has_any (...) in Defender XDR Custom Detection NRT_squid_events_for_mining_pools.yaml so Continuous (PT0S) rule enablement succeeds in the Defender XDR NRT streaming engine.", contentTypes: [] },
      { version: "3.2.2", date: "19-10-2026", text: "Restored DeployParser parameter and Parser resource deployment condition for the two workspace function Parsers alongside the seven disabled Defender XDR Custom Detections and two Defender Workbooks so Content Hub installation and multi-workspace deployment succeed.", contentTypes: ["Workbook","Parser"] },
      { version: "3.2.1", date: "14-10-2026", text: "Added seven disabled Defender XDR Custom Detections, including an hourly (PT1H) scheduled approximation of the source NRT mining-pool rule with unspecified engine-managed lookback, and two converted Defender Workbooks with mandatory workspace-function dependencies for the Syslog overview. Offline content validation passed; runtime, NRT parity, workbook UI and provider acceptance remain unverified.", contentTypes: ["Workbook"] },
      { version: "3.1.2", date: "12-10-2026", text: "Added seven disabled Defender XDR Custom Detections converted from Syslog Analytic Rules, with source provenance. Offline structural validation passed; runtime validation was not performed.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.7", date: "04-11-2024", text: "Updated the Syslog Data Connector template to latest version", contentTypes: ["Data Connector"] },
      { version: "3.0.6", date: "01-08-2024", text: "Updated Analytic rules for entity mappings and parameter for parser function", contentTypes: ["Analytic Rule","Parser"] },
      { version: "3.0.5", date: "16-07-2024", text: "Added 2 new Workspace Function Parsers and a new Workbook", contentTypes: ["Workbook","Parser"] },
      { version: "3.0.4", date: "27-06-2024", text: "Updated Connectivity criteria query for Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "10-04-2024", text: "Updated Entity Mappings Analytic Rule FailedLogonAttempts_UnknownUser.yaml", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "21-02-2024", text: "Addition of new Syslog AMA Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "01-02-2024", text: "Hunting Queries Description updated", contentTypes: ["Hunting Query"] },
    ],
  },
  {
    name: "Tacit Red IOC CrowdStrike",
    alias: "TacitRed-IOC-CrowdStrike",
    entries: [
      { version: "3.0.3", date: "06-03-2026", text: "Added User-Agent: data443-tacitred-crowdstrike/1.0 header to CrowdStrike API calls (OAuth2 token + IOC POST) for CrowdStrike Technology Partner certification compliance.", contentTypes: [] },
      { version: "3.0.2", date: "02-03-2026", text: "Fixed hardcoded CrowdStrike_BaseUrl default (https://api.us-2.crowdstrike.com) causing auth failures for US-1/EU-1 customers. Cleared to empty string with regional URL guidance.", contentTypes: [] },
      { version: "3.0.1", date: "17-02-2026", text: "Fixed InvalidResourceLocation error: removed non-standard location parameter from inner template. Added missing hidden-SentinelTemplateName and hidden-SentinelTemplateVersion tags so playbook template appears in Sentinel Automation. Removed TacitRed_Domain filter — playbook now fetches all findings.", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "23-01-2026", text: "Initial Solution Release - Playbook for automated IOC synchronization between TacitRed and CrowdStrike Falcon. Supports Domain and SHA256 IOC types.", contentTypes: ["Playbook"] },
    ],
  },
  {
    name: "Tacit Red SentinelOne",
    alias: "TacitRed-SentinelOne",
    entries: [
      { version: "3.0.3", date: "03-03-2026", text: "Added filter.accountIds to SentinelOne IOC POST request body. Without this field, the SentinelOne API (/web/api/v2.1/threat-intelligence/iocs) returns HTTP 500. Playbook now includes the account ID in the POST body for reliable IOC creation.", contentTypes: ["Playbook"] },
      { version: "3.0.2", date: "23-02-2026", text: "Fixed SentinelOne_BaseUrl parameter: default value was hardcoded to https://usea1-001.sentinelone.net (a non-existent placeholder URL) since v1.0.0. Customers deploying from Content Hub without changing this field would get a connection timeout on every playbook run. Default is now blank — customers must enter their actual SentinelOne console URL. Updated parameter description and README to guide customers.", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "17-02-2026", text: "Fixed InvalidResourceLocation deployment error by removing non-standard location parameter from inner template, aligned with standard Content Hub variable pattern. Fixed metadata resource name bracket type. Removed TacitRed_Domain filter parameter from deployment UI. Added missing hidden-SentinelTemplateName and hidden-SentinelTemplateVersion tags for Content Hub template discovery.", contentTypes: [] },
      { version: "3.0.0", date: "09-12-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Tacit Red Threat Intelligence",
    alias: "TacitRedThreatIntelligence",
    entries: [
      { version: "3.0.0", date: "09-12-2025", text: "Initial TacitRed Compromised Credentials CCF solution package with data connector, analytics rules and workbook.", contentTypes: ["Data Connector","Workbook"] },
    ],
  },
  {
    name: "Tailscale (CCF)",
    entries: [
      { version: "3.0.0", date: "19-05-2026", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "TAJ APPS Android C2 Feed",
    entries: [
      { version: "3.3.0", date: "10-12-2026", text: "Initial release: data connector (Codeless Connector Framework), 10 analytics rules, 14 hunting queries, a workbook, 4 parsers and an incident enrichment playbook.", contentTypes: ["Hunting Query","Data Connector","Playbook","Workbook","Parser"] },
    ],
  },
  {
    name: "Team Cymru Scout",
    entries: [
      { version: "3.1.2", date: "16-09-2026", text: "Migrated TeamCymruScoutLiveInvestigation and TeamCymruScoutEnrichIncident playbooks from the retired HTTP Data Collector API to the Logs Ingestion API.", contentTypes: ["Playbook"] },
      { version: "3.1.1", date: "25-09-2025", text: "Fixed bug in TeamCymruScoutEnrichIncident playbook.", contentTypes: ["Playbook"] },
      { version: "3.1.0", date: "16-05-2025", text: "Updated Workbook, Parser, Data Connector and created new playbook.", contentTypes: ["Data Connector","Playbook","Workbook","Parser"] },
      { version: "3.0.0", date: "07-08-2024", text: "Added Solution for Team Cymru Scout.", contentTypes: [] },
    ],
  },
  {
    name: "Teams",
    entries: [
      { version: "3.2.2", date: "09-11-2026", text: "Added Defender XDR Workbook (*MicrosoftTeams*) and repackaged Solution with V3.1.", contentTypes: ["Workbook"] },
      { version: "3.0.2", date: "07-08-2026", text: "Repackage solution for type in workbook, maintemplate, createUIDefinition, playbook old schema version.", contentTypes: ["Playbook","Workbook"] },
      { version: "3.0.1", date: "10-04-2025", text: "Not permitted to use SNOW or SN as abbreviation for ServiceNow.", contentTypes: [] },
      { version: "3.0.0", date: "19-07-2023", text: "Updated Workbook template to remove unused variables.", contentTypes: ["Workbook"] },
    ],
  },
  {
    name: "Tenable App",
    entries: [
      { version: "3.1.2", date: "03-04-2026", text: "Updated checkpoint field in vuln data fetching. New field name: indexed_at", contentTypes: [] },
      { version: "3.1.2", date: "03-04-2026", text: "Corrected Tenable_IE_CL table references in Data Connector Configuration.", contentTypes: ["Data Connector"] },
      { version: "3.1.2", date: "03-04-2026", text: "Update PyTenableUABuild value to 3.1.0 in template.", contentTypes: [] },
      { version: "3.1.2", date: "03-04-2026", text: "Updating data connector UI page for multiple rsyslog configuration support in Tenable IE.", contentTypes: ["Data Connector"] },
      { version: "3.1.2", date: "03-04-2026", text: "Updated schema for Vulnerabilities and WAS Vulnerabilities in Tenable VM.", contentTypes: [] },
      { version: "3.1.1", date: "12-09-2025", text: "Added button for Azure Gov Cloud in the UI page of the data connector.", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "19-06-2025", text: "Updated the python runtime version to 3.12. Updated pyTenable sdk version to 1.7.4. Added support for WAS Asset and WAS Vuln data ingestion. Removed Queue Trigger functions and updated with Durable Functions. Added support for Log Ingestion API and updated parsers and playbooks accordingly", contentTypes: ["Playbook","Parser"] },
      { version: "3.0.1", date: "05-09-2024", text: "Updated the python runtime version to 3.11", contentTypes: [] },
      { version: "3.0.0", date: "03-07-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Test Solution",
    alias: "TestSolution",
    entries: [
      { version: "3.0.0", date: "Contribution date in specific format", text: "overview about solution", contentTypes: [] },
    ],
  },
  {
    name: "TheHive",
    entries: [
      { version: "3.1.0", date: "03-12-2026", text: "Added TheHive data connector upgrade guidance: disconnect the legacy connection before upgrading, reconnect with a unique alias, and verify ingestion. Expanded the TheHiveData_CL column descriptions.", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "06-11-2026", text: "Adding multi-instance support", contentTypes: [] },
      { version: "3.0.2", date: "06-04-2026", text: "codeless Data Connector bases on Rest + api polling Moved to GA + small fix to avoid arm-ttk validation issue", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "05-03-2026", text: "codeless Data Connector bases on Rest api polling", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "05-09-2023", text: "Manual deployment instructions updated for Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Theom",
    entries: [
      { version: "3.2.0", date: "27-10-2026", text: "Applied GA CCF Data Connector updates. Added the Theom_Alerts Parser to normalize legacy and CCF alerts while preserving the existing TheomAlertsV2 Parser unchanged, and updated the Workbook to use Theom_Alerts; regenerated package templates with secure nested parameter types", contentTypes: ["Data Connector","Workbook","Parser"] },
      { version: "3.1.0", date: "30-09-2026", text: "Added a new Theom Data Connector using the Codeless Connector Framework with DCR-based ingestion and an alias parser; corrected its public documentation and technology references, Analytical Rule branding, and package ARM parameter types", contentTypes: ["Analytic Rule","Data Connector","Parser"] },
      { version: "3.0.0", date: "04-12-2023", text: "Updated all Analytical Rules with entity mappings", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "Thinkst Canary",
    alias: "ThinkstCanary",
    entries: [
      { version: "3.0.0", date: "18-08-2026", text: "Initial CCF connector and analytic rule for ingesting and detecting Thinkst Canary and Canarytoken incidents.", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "Threat Analysis & Response",
    alias: "ThreatAnalysis&Response",
    entries: [
      { version: "3.2.2", date: "29-10-2026", text: "Added 2 Defender XDR Workbooks (ThreatAnalysis&Response, DynamicThreatModeling&Response) and updated Workbooks visibility parameter scoping.", contentTypes: ["Workbook"] },
      { version: "3.0.1", date: "01-09-2025", text: "Updated the Threat Analysis & Response workbook to view in graphical view.", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "11-11-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID.", contentTypes: [] },
    ],
  },
  {
    name: "Threat Intelligence",
    entries: [
      { version: "3.1.3", date: "20-01-2026", text: "Updated Analytical Rule to include the missing column.", contentTypes: ["Analytic Rule"] },
      { version: "3.1.2", date: "26-06-2025", text: "Updated TI Map IP Entity to CommonSecurityLog Analytical Rules to exclude private ips", contentTypes: ["Analytic Rule"] },
      { version: "3.1.1", date: "22-01-2025", text: "Fixed feature flag configs for PMDTI, MDTI, and UploadAPI based on the new FeatureStates. Fix api-version and documentation link for UploadAPI.", contentTypes: [] },
      { version: "3.1.0", date: "15-01-2025", text: "Updated feature flags for PMDTI and MDTI for GA, and Upload API for PP.", contentTypes: [] },
      { version: "3.0.9", date: "04-12-2024", text: "Modified DomainEntity_EmailUrlInfo Analytic Rule to resolve memory issues", contentTypes: ["Analytic Rule"] },
      { version: "3.0.8", date: "28-11-2024", text: "Removed (Preview) from name for Data Connectors Microsoft Defender Threat Intelligence and Premium Microsoft Defender Threat Intelligence, make the MDTI and PMDTI data connctors available in gov solution, and update descriptions of data connectors.", contentTypes: ["Data Connector"] },
      { version: "3.0.7", date: "24-10-2024", text: "Updated Columns of Analytical Rules", contentTypes: ["Analytic Rule"] },
      { version: "3.0.6", date: "24-09-2024", text: "Updated Entity Mappings of Analytical Rules", contentTypes: ["Analytic Rule"] },
      { version: "3.0.5", date: "19-08-2024", text: "Updated isConnectedQuery for Data Connector of \"Threat Intelligence Upload Indicators API\".", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "22-05-2024", text: "Updated connectivity criteria for Data Connector and added New Data Connector for Premium Microsoft Defender Threat Intelligence (Preview)", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "21-03-2024", text: "Updated Entity Mappings of Analytical Rules", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "23-10-2023", text: "Updated KQL of analytic rules to improve performance in large datasets", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "22-08-2023", text: "Removed (Preview) from Name field in Analytical Rules", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "14-08-2023", text: "Modified Analytical Rule (TI map Domain entity to SecurityAlert). Updated dynamic([1]) to dynamic([1,1]) so as to make result array of array consistent.", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "Threat Intelligence (NEW)",
    entries: [
      { version: "3.2.3", date: "23-11-2026", text: "Fixed Microsoft Graph validation error in XDR Detection (imDns_DomainEntity_DnsEvents.yaml) by replacing incomplete DNS entity mapping with DNSDomainName in customDetails, synchronized querySha256 in 3 XDR Detections (DomainEntity_CommonSecurityLog.yaml, DomainEntity_PaloAlto.yaml, URLEntity_PaloAlto.yaml), and added GitHubAudit dataType metadata to Threat Intel Matches to GitHub Audit Logs.yaml.", contentTypes: [] },
      { version: "3.2.2", date: "26-10-2026", text: "Added 52 Defender XDR Custom Detections. Updated Analytic Rule (DomainEntity_PaloAlto.yaml) and Workbook (ThreatIntelligenceNew.json).", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.21", date: "29-07-2026", text: "Removed the Premium Microsoft Defender Threat Intelligence Data Connector from the Threat Intelligence (NEW) Solution.", contentTypes: ["Data Connector"] },
      { version: "3.0.20", date: "21-07-2026", text: "Updated the URLEntity AuditLogs analytic rule to 1.2.11 and refine its URL extraction and lowercase normalization so URL IoC matches in AuditLogs are more reliable.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.19", date: "21-06-2026", text: "Standardized naming and corrected the incorrect mapping for dataTypes: EmailEvents and dataTypes: EmailUrlInfo with connectorId: Office365 and connectorId: AzureActiveDirectory across multiple Analytic Rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.18", date: "04-05-2026", text: "Export to TAXII connector proceeds to GA.", contentTypes: [] },
      { version: "3.0.17", date: "02-04-2026", text: "Updated TI map Domain entity to SecurityAlert analytic rule with deduplication and filters", contentTypes: ["Analytic Rule"] },
      { version: "3.0.16", date: "25-03-2026", text: "Optimized TI map Domain entity to EmailUrlInfo analytic rule with deduplication and filters", contentTypes: ["Analytic Rule"] },
      { version: "3.0.15", date: "09-03-2026", text: "Update IPEntity_DuoSecurity Analytic Rule", contentTypes: ["Analytic Rule"] },
      { version: "3.0.14", date: "16-02-2026", text: "Added Analytic Rule for URL IOC", contentTypes: ["Analytic Rule"] },
      { version: "3.0.13", date: "27-01-2026", text: "Updated package to include latest query changes.", contentTypes: [] },
      { version: "3.0.12", date: "23-12-2025", text: "Replaces the 'AlertPriority' field with 'Severity' in the IPEntity_AppServiceHTTPLogs analytic rule and updates all related references.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.11", date: "02-12-2025", text: "Update Threat Intelligence package and release notes", contentTypes: [] },
      { version: "3.0.10", date: "20-11-2025", text: "Update Syntax for IPEntity_CloudAppEvents_Updated.yaml Rule", contentTypes: [] },
      { version: "3.0.9", date: "07-11-2025", text: "Updated EmailEntity_CloudAppEvents_Updated.yaml to adjust lookback periods to match the query period and frequency.", contentTypes: [] },
      { version: "3.0.8", date: "18-10-2025", text: "Update IPEntity_AzureFirewall.yaml to use Resource specific tables rather than AzureDiagnostics", contentTypes: [] },
      { version: "3.0.7", date: "16-10-2025", text: "Added new connector for Threat Intelligence TAXII export and now available in public preview.", contentTypes: [] },
      { version: "3.0.6", date: "08-09-2025", text: "Fixed the problem related to the Workbook query", contentTypes: ["Workbook"] },
      { version: "3.0.5", date: "03-09-2025", text: "Support for a new data type, ThreatIntelObjects, across multiple Threat Intelligence Data Connector templates", contentTypes: ["Data Connector"] },
      { version: "3.0.4", date: "08-08-2025", text: "Updated Data Connectors and Analytic Rules to ensures consistency and likely aligns with updated connector schemas or naming conventions", contentTypes: ["Analytic Rule","Data Connector"] },
      { version: "3.0.3", date: "25-07-2025", text: "Added several new Data Connectors for Microsoft Sentinel, aimed at enhancing threat intelligence integration capabilities", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "10-07-2025", text: "Improve kql query efficiency and accuracy", contentTypes: [] },
      { version: "3.0.1", date: "17-04-2025", text: "Updated entity mappings of Analytic Rules", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "02-04-2025", text: "Initial solution release", contentTypes: [] },
    ],
  },
  {
    name: "Threat Intelligence Solution for Azure Government",
    entries: [
      { version: "3.0.5", date: "22-01-2025", text: "Fixed feature flag configs for PMDTI, MDTI, and UploadAPI based on the new FeatureStates. Fix api-version and documentation link for UploadAPI.", contentTypes: [] },
      { version: "3.0.4", date: "15-01-2025", text: "Updated feature flags for PMDTI and MDTI for GA, and Upload API for PP.", contentTypes: [] },
      { version: "3.0.3", date: "28-11-2024", text: "Removed (Preview) from name for Data Connectors Microsoft Defender Threat Intelligence and Premium Microsoft Defender Threat Intelligence, make the MDTI and PMDTI data connctors available in gov solution, and update descriptions of data connectors.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "19-08-2024", text: "Updated isConnectedQuery for Data Connector of \"Threat Intelligence Upload Indicators API\".", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "06-08-2024", text: "Updated the URL in data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "02-08-2024", text: "Added a new data connector of \"Threat Intelligence Upload Indicators API\" for Fairfax", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "ThreatConnect",
    entries: [
      { version: "3.0.1", date: "02-07-2025", text: "Updated ThreatConnect Workbook to ThreatIntelIndicators table references.", contentTypes: ["Workbook"] },
      { version: "3.0.1", date: "10-06-2024", text: "Added missing AMA Data Connector reference in Analytic rules", contentTypes: ["Analytic Rule","Data Connector"] },
      { version: "3.0.0", date: "12-10-2023", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Tomcat",
    entries: [
      { version: "3.0.2", date: "10-09-2026", text: "Fixed the API version issue", contentTypes: [] },
      { version: "3.0.1", date: "09-12-2024", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "13-08-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Torq",
    entries: [
      { version: "3.0.1", date: "24-12-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Transmit Security",
    alias: "TransmitSecurity",
    entries: [
      { version: "3.0.3", date: "20-10-2026", text: "Added the StepInvocationId field (step_invocation_id) to the CCF data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "13-07-2026", text: "Update data connector from the deprecated Azure Function connector to CCF", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "03-09-2024", text: "Updated the python runtime version to 3.11", contentTypes: [] },
      { version: "3.0.0", date: "11-07-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Trellix",
    entries: [
      { version: "3.1.0", date: "03-12-2026", text: "Added upgrade and reconnection guidance to the Trellix data connector and customer README.", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "11-11-2026", text: "Added multi-instance support to the Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "08-07-2026", text: "Remove unsupported template attributes from table definition", contentTypes: [] },
      { version: "3.0.1", date: "03-04-2026", text: "Move Trellix solution to GA, remove preview state.", contentTypes: [] },
      { version: "3.0.0", date: "26-02-2026", text: "Introduce the Trellix solution with a CCF Data Connector and parser", contentTypes: ["Data Connector","Parser"] },
    ],
  },
  {
    name: "Trend Micro Apex One",
    entries: [
      { version: "3.2.4", date: "19-12-2026", text: "Corrected invalid tactic names in two Hunting Queries.", contentTypes: ["Hunting Query"] },
      { version: "3.2.3", date: "16-11-2026", text: "Updated Parser TMApexOneEvent to fix project-away column resolution error.", contentTypes: ["Parser"] },
      { version: "3.2.2", date: "28-10-2026", text: "Added Defender XDR analytics detections and workbooks for Trend Micro Apex One.", contentTypes: ["Workbook"] },
      { version: "3.0.3", date: "13-12-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "12-07-2024", text: "Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "25-10-2023", text: "Hunting Query column corrected", contentTypes: ["Hunting Query"] },
      { version: "3.0.0", date: "22-09-2023", text: "Addition of new Trend Micro Apex One AMA Data connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Trend Micro Cloud App Security",
    entries: [
      { version: "3.2.2", date: "20-04-2026", text: "Migrated Analytic Rules and Workbooks to Microsoft Defender XDR detections and workbooks.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.1.2", date: "23-07-2026", text: "Updated CCF Data Connector graph queries pattern.", contentTypes: ["Data Connector"] },
      { version: "3.1.1", date: "17-07-2026", text: "Promoted CCF connector (TrendMicroCASConnector) to General Availability: set isPreview to false and removed Preview disclaimer from solution description.", contentTypes: [] },
      { version: "3.1.0", date: "02-07-2026", text: "Updated Underlying Microsoft Technologies list in the solution description to include Codeless Connector Framework (CCF), Log Ingestion API, and Data Collection Rules (DCR) for the CCF data connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "29-05-2026", text: "Added dual-schema parser support for CLv1 (TrendMicroCAS_CL) and CLv2 (TrendMicroCASV2_CL) data, introduced Codeless Connector Framework (CCF) Data Connector alongside the legacy Azure Function connector.", contentTypes: ["Data Connector","Parser"] },
      { version: "2.0.0", date: "23-08-2023", text: "Initial release.", contentTypes: [] },
    ],
  },
  {
    name: "Trend Micro Deep Security",
    entries: [
      { version: "3.0.1", date: "03-01-2025", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "27-06-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "2.0.1", date: "11-11-2022", text: "Updated OfferId", contentTypes: [] },
      { version: "2.0.0", date: "20-07-2022", text: "Initial Package", contentTypes: [] },
    ],
  },
  {
    name: "Trend Micro TippingPoint",
    entries: [
      { version: "3.0.1", date: "06-01-2025", text: "Removed Deprecated Data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "27-06-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "2.0.2", date: "30-05-2023", text: "Updated Package", contentTypes: [] },
      { version: "2.0.1", date: "11-11-2022", text: "Initial Release", contentTypes: [] },
    ],
  },
  {
    name: "Trend Micro Vision One",
    entries: [
      { version: "3.2.3", date: "10-12-2026", text: "Added Defender XDR Custom Detection (uses static title, description, and High severity; alertDetailsOverride is not supported on Defender XDR) and XDR Workbook for hybrid V3.1 solution packaging; aligned Data Connector Content Hub display name with official product name (TrendAI Vision One™)", contentTypes: ["Data Connector","Workbook"] },
      { version: "3.0.1", date: "30-01-2025", text: "Updated hyperlink in Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "TrendAI Vision One(CCF)",
    entries: [
      { version: "3.0.3", date: "25-11-2026", text: "Added INT-US, STG-US, and STG-EU API domain options for both connectors and removed the MEA API domain option.", contentTypes: [] },
      { version: "3.0.2", date: "07-10-2026", text: "Fixed Package template for portal deployment and corrected array-typed default values for the excludeThirdPartyOat and apiDomain connector parameters. Updated OAT Parser to deduplicate records by tenant-scoped xdrCustomerId_g and detail_uuid_g, and reworked the rt column handling to allow non-destructive upgrade from 3.0.1.", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "16-09-2026", text: "Updated connector version.", contentTypes: [] },
      { version: "3.0.0", date: "05-08-2026", text: "Initial release of TrendAI Vision One solution via Codeless Connector Framework (CCF). Includes Workbench Alerts and OAT Detections connectors with DCR-based ingestion-time transformations, dropdown selectors for API domain and third-party exclusion, TMV1-Filter pass-through support, KQL parsers, an analytic rule with MITRE ATT&CK mappings, and a workbook dashboard. Fixed ARM template bracket escaping, added token rotation warning, optimized workbook queries, and removed the null alertRuleTemplateName field.", contentTypes: ["Analytic Rule","Workbook","Parser"] },
    ],
  },
  {
    name: "Tropico",
    entries: [
      { version: "3.0.0", date: "02-12-2025", text: "Initial release", contentTypes: [] },
    ],
  },
  {
    name: "Ubiquiti UniFi",
    entries: [
      { version: "3.2.2", date: "21-10-2026", text: "Added Defender XDR Custom Detections (10, migrated from the Analytic Rules) and Defender XDR Workbook (migrated from Ubiquiti workbook); V3.1 packaging.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.4", date: "17-12-2025", text: "Updated UbiquitiAuditEvent parser for new log format.", contentTypes: ["Parser"] },
      { version: "3.0.3", date: "04-12-2024", text: "Removed Deprecated Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "09-08-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "16-07-2024", text: "Updated the Analytic rules for missing TTP", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "23-01-2024", text: "Updated the Data Connector by removing preview-tag", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "UEBA Essentials",
    entries: [
      { version: "3.2.2", date: "20-04-2026", text: "Added Defender XDR Workbook for UEBA Behaviors Analysis.", contentTypes: ["Workbook"] },
      { version: "3.0.6", date: "10-02-2026", text: "Removed hardcoded PII-like sample values in the UEBA workbook by replacing specific \"value\" fields with empty strings", contentTypes: ["Workbook"] },
      { version: "3.0.5", date: "05-02-2026", text: "Resolved the UEBA Behaviors Analysis Workbook loading issue", contentTypes: ["Workbook"] },
      { version: "3.0.4", date: "29-01-2026", text: "Added new UEBA Behaviors Analysis Workbook to solution", contentTypes: ["Workbook"] },
      { version: "3.0.3", date: "24-11-2025", text: "Added new Hunting Queries", contentTypes: ["Hunting Query"] },
      { version: "3.0.2", date: "04-11-2025", text: "Enhance UEBA Essentials with multi-cloud detection capabilities", contentTypes: [] },
      { version: "3.0.1", date: "23-09-2024", text: "Updated query logic in Hunting Query [Anomalous Sign-in Activity]", contentTypes: ["Hunting Query"] },
      { version: "3.0.0", date: "07-11-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID.", contentTypes: [] },
      { version: "4.1.0", date: "23-11-2025", text: "Added new hunting queries: User-Centric Anomaly Investigation, Anomaly Detection Trend Analysis, Anomaly Template Distribution, Anomalous High-Score Activity Triage, Top Anomalous Source IP Triage. Updated solution version.", contentTypes: ["Hunting Query"] },
    ],
  },
  {
    name: "UniFi Site Manager (CCF)",
    entries: [
      { version: "3.0.0", date: "22-05-2026", text: "Initial Solution Release - UniFi Site Manager (CCF) with single-card multi-poller (sites, hosts, devices, ISP metrics), 22 analytic rules, 8 hunting queries, operations workbook and Unifi_SiteManager_* custom tables", contentTypes: ["Analytic Rule","Hunting Query","Workbook"] },
    ],
  },
  {
    name: "Uniqkey",
    entries: [
      { version: "3.0.0", date: "25-08-2026", text: "Initial release of the Uniqkey solution with a CCF data connector for Uniqkey security events", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Upwind",
    entries: [
      { version: "3.0.4", date: "21-10-2026", text: "Added instructions for updating an existing deployment to the data connector page, and replaced the retired UpwindThreatLookbackMinutes parameter with UpwindCatalogSchedule. Connector code since 3.0.3: each run fetches only what changed in its time window and stays inside the Function App timeout, with a periodic full catalog sync, and vulnerability findings fill the exploitable, internet_exposure, fix, fix_available, image_name and status columns. To get it, redeploy the Function App with Deploy to Azure.", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "28-07-2026", text: "Expanded ingestion from 1 to 6 Upwind API endpoints, fixed asset ingestion and deployment issues, enabled cross-resource-group Log Analytics support, and resolved custom-table schema conflicts by renaming reserved columns.", contentTypes: [] },
      { version: "3.0.2", date: "28-04-2026", text: "Fixed Function App deployment: restructured zip package to flat layout and removed separate App Service Plan for correct code deployment.", contentTypes: [] },
      { version: "3.0.1", date: "12-04-2026", text: "Updated SolutionMetadata publisherId to align the solution package metadata with publisher validation requirements.", contentTypes: [] },
      { version: "3.0.0", date: "10-03-2026", text: "Initial solution release.", contentTypes: [] },
    ],
  },
  {
    name: "Utimaco Enterprise Secure Key Manager",
    entries: [
      { version: "3.0.0", date: "11-06-2026", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Vaikora-Azure Security Center",
    alias: "Vaikora-AzureSecurityCenter",
    entries: [
      { version: "3.0.1", date: "28-05-2026", text: "Aligned the playbook and analytic rules with the Vaikora /actions API response shape. Poll_Vaikora_Actions now builds the query string inside the URI and omits the agent_id segment when VaikoraAgentId is empty (the API rejects an empty UUID with HTTP 422). Send_to_Log_Analytics body rewritten to action fields (action_id, agent_id, action_type, resource_type, resource_id, status, severity, policy_id, policy_decision, is_anomaly, anomaly_score, anomaly_reason, log_hash, timestamp) and Log-Type set to Vaikora_AgentSignals. is_anomaly wrapped with toLower(string(coalesce(...))) so JSON serializes as true/false instead of True/False. Parse_Response schema accepts nullable fields. Filter_High_Risk_Actions drops the threat_detected check (field does not exist on the API response). All three analytic rules rewritten to query Vaikora_AgentSignals_CL with action-field columns, with entityMappings mapping agent_id to Account.Name.", contentTypes: ["Analytic Rule","Playbook"] },
      { version: "3.0.0", date: "28-04-2026", text: "Initial release. Vaikora AI to Microsoft Defender for Cloud integration with security alert ingestion and three analytic rules for high-severity, anomaly, and feed outage detection.", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "Vaikora-Crowd Strike-Threat Intelligence",
    alias: "Vaikora-CrowdStrike-ThreatIntelligence",
    entries: [
      { version: "3.0.1", date: "28-05-2026", text: "Fixed Get_Vaikora_Actions URI to omit the agent_id query parameter when VaikoraAgentId is empty. Without the fix the request includes agent_id= and the Vaikora API rejects it with HTTP 422.", contentTypes: [] },
      { version: "3.0.0", date: "28-04-2026", text: "Initial release. Vaikora AI to CrowdStrike IOC integration with automated severity mapping and deduplication.", contentTypes: [] },
    ],
  },
  {
    name: "Vaikora-O365",
    entries: [
      { version: "3.0.0", date: "13-05-2026", text: "Initial release. Vaikora for O365 quarantine solution pairing the customer-tenant Vaikora-O365 black-box Azure VM with Microsoft Sentinel. Ships one Sentinel-incident-triggered playbook (VaikoraO365ToQuarantine) and three analytic rules over the VaikoraO365_Quarantine_CL custom Log Analytics table: high-confidence phishing/suspected quarantine, abnormal quarantine rate spikes, and engine offline detection.", contentTypes: ["Analytic Rule","Playbook"] },
    ],
  },
  {
    name: "Vaikora-Sentinel",
    entries: [
      { version: "3.0.1", date: "28-05-2026", text: "Fixed data connector DCR stream and KQL transform mapping. Vaikora API response fields now populate the Vaikora_AgentSignals_CL table.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "18-04-2026", text: "Initial Vaikora AI Agent Behavioral Signals CCF solution package with data connector, analytics rules and workbook.", contentTypes: ["Data Connector","Workbook"] },
    ],
  },
  {
    name: "Vaikora-Sentinel One-Threat Intelligence",
    alias: "Vaikora-SentinelOne-ThreatIntelligence",
    entries: [
      { version: "3.0.1", date: "28-05-2026", text: "Fixed Get_Vaikora_Actions URI to omit the agent_id query parameter when VaikoraAgentId is empty. Without the fix the request includes agent_id= and the Vaikora API rejects it with HTTP 422.", contentTypes: [] },
      { version: "3.0.0", date: "28-04-2026", text: "Initial release. Polls Vaikora AI Agent Security API every 6 hours for high-severity and anomaly actions, pushes IOCs to SentinelOne Threat Intelligence API. SHA256 IOC type from log_hash, risk score severity mapping (0-100 to SentinelOne 2-7), STAR rule auto-creation, Content Hub ready. Added top-level metadata block to standalone playbook, renamed logicAppName parameter to PlaybookName, set playbookVersion1 to \"1.0.0\" to match hidden-SentinelTemplateVersion tag, per Cyren-SentinelOne reference pattern.", contentTypes: ["Playbook"] },
    ],
  },
  {
    name: "Valence Security",
    entries: [
      { version: "3.0.1", date: "16-09-2026", text: "Migrated the Data Connector to CCF Push (Codeless Connector Framework). Alerts now ingest into ValenceAlerts_CL (previously ValenceAlert_CL) and a new ValenceAuditLogs_CL table was added. The stream schema and DCR transformations match the payload sent by the Valence platform, and a sentinelSeverity column maps Valence's Critical severity into Microsoft Sentinel's supported range.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "27-11-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Valimail Enforce",
    alias: "ValimailEnforce",
    entries: [
      { version: "3.0.1", date: "28-05-2026", text: "Fixed Data Connector publisher display name typo (Valimmail → Valimail) in the Sentinel UI.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "22-04-2026", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "vArmour Application Controller",
    entries: [
      { version: "3.0.1", date: "27-06-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "04-09-2023", text: "Addition of new vArmour Application Controller AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Varonis Purview",
    entries: [
      { version: "3.0.1", date: "25-03-2026", text: "Updated Schema Configuration", contentTypes: [] },
      { version: "3.0.0", date: "27-10-2025", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Varonis SaaS",
    alias: "VaronisSaaS",
    entries: [
      { version: "3.3.0", date: "23-10-2026", text: "Removed the deprecated Azure Function data connector from the solution. The workbook now queries only the VaronisAlertsV2_CL table populated by the CCF Push data connector. Added a note to the connector page that deployment must be done from Microsoft Sentinel in the Azure portal", contentTypes: ["Data Connector","Workbook"] },
      { version: "3.2.0", date: "20-08-2026", text: "CCF Push data connector now ingests into the dedicated VaronisAlertsV2_CL table to avoid schema conflicts with the legacy Azure Function connector's table", contentTypes: ["Data Connector"] },
      { version: "3.1.1", date: "29-07-2026", text: "Mark Azure Function data connector as Deprecated", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "21-04-2026", text: "Add CCF Push data connector", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "25-11-2025", text: "Add Informational severity level support", contentTypes: [] },
      { version: "3.0.2", date: "12-09-2025", text: "Save last alert ingest time", contentTypes: [] },
      { version: "3.0.1", date: "02-12-2025", text: "Bug fixes", contentTypes: [] },
      { version: "3.0.0", date: "02-07-2024", text: "Refactor azure function", contentTypes: [] },
    ],
  },
  {
    name: "Vectra AI Detect",
    entries: [
      { version: "3.0.2", date: "02-12-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "27-06-2024", text: "Deprecating Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "16-02-2024", text: "Addition of new Vectra AI Detect AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Vectra AI Stream",
    entries: [
      { version: "3.0.1", date: "19-11-2024", text: "Added new Parser vectra_match to the Solution Update the solution to support a new metadata type: match (suricata)", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "10-07-2024", text: "Added new AMA Data Connector Removed deprecated content Hunting Queries And Workbooks Added new Parsers to the Solution", contentTypes: ["Hunting Query","Data Connector","Workbook","Parser"] },
    ],
  },
  {
    name: "Vectra XDR",
    entries: [
      { version: "3.3.1", date: "17-06-2026", text: "Added Playbooks, Workbooks, Anlaytic rules, Migrated function app based data connector to CCF based data connector", contentTypes: ["Data Connector","Playbook","Workbook"] },
      { version: "3.3.0", date: "29-10-2025", text: "Added Playbooks, Vectra API version update and Log ingestion API support", contentTypes: ["Playbook"] },
      { version: "3.2.0", date: "01-08-2024", text: "Added Playbooks, Analytic rules and updated Data Connector and Workbook", contentTypes: ["Analytic Rule","Data Connector","Playbook","Workbook"] },
      { version: "3.1.1", date: "03-04-2024", text: "Repackaged for parser issue fix on reinstall", contentTypes: ["Parser"] },
      { version: "3.1.0", date: "04-01-2024", text: "Included Parser files in yaml format", contentTypes: ["Parser"] },
      { version: "3.0.2", date: "04-10-2023", text: "Enhanced Data Connector logic to post data into Sentinel", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "21-08-2023", text: "Workbook metadata issue resolved", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "03-08-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Veeam",
    entries: [
      { version: "3.1.1", date: "31-07-2026", text: "Removed CCF public-preview content (reverted PR #14462); added NuGet packageSourceMapping to the Azure Functions build to prevent dependency-confusion", contentTypes: [] },
      { version: "3.1.0", date: "10-06-2026", text: "Added Veeam Data Connector (CCF) with support for VeeamMalwareEventsV2_CL, VeeamSecurityComplianceAnalyzerV2_CL, VeeamAuthorizationEventsV2_CL, VeeamOneTriggeredAlarmsV2_CL, VeeamCovewareFindingsV2_CL, and VeeamSessionsV2_CL. Added alias parsers parser_VeeamMalwareEventsV2AliasFunction, parser_VeeamSecurityComplianceAnalyzerV2AliasFunction, parser_VeeamAuthorizationEventsV2AliasFunction, parser_VeeamOneTriggeredAlarmsV2AliasFunction, parser_VeeamCovewareFindingsV2AliasFunction, and parser_VeeamSessionsV2AliasFunction. Reverted in 3.1.1.", contentTypes: ["Data Connector","Parser"] },
      { version: "3.0.2", date: "15-10-2025", text: "Updated author to Veeam Software", contentTypes: [] },
      { version: "3.0.1", date: "03-10-2025", text: "Updated Coveware security findings integration; Removed irrelevant mappings from all analytic rules; Updated Workbooks drilldown capabilities", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.0", date: "26-08-2025", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Veritas NetBackup",
    entries: [
      { version: "3.0.0", date: "13-11-2024", text: "Initial version", contentTypes: [] },
    ],
  },
  {
    name: "Versasec CMS",
    alias: "VersasecCMS",
    entries: [
      { version: "3.0.2", date: "25-02-2026", text: "ApiVersion for SavedSearches has been updated by Micrososft", contentTypes: [] },
      { version: "3.0.1", date: "05-02-2026", text: "Improvement in paging request and added new Analytic Rule and Parsers.", contentTypes: ["Analytic Rule","Parser"] },
      { version: "3.0.0", date: "11-12-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "VirtualMetric DataStream",
    entries: [
      { version: "3.0.0", date: "19-09-2025", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "VirusTotal",
    entries: [
      { version: "3.0.2", date: "04-09-2026", text: "Added playbooks for using the log ingestion API to send data.", contentTypes: ["Playbook"] },
      { version: "3.0.1", date: "02-06-2025", text: "Updated Playbook instructions for clarity", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "11-01-2024", text: "Updated solution to 3.0.0 to fix IP Enrichment - Virus Total report playbook", contentTypes: ["Playbook"] },
    ],
  },
  {
    name: "Visa Threat Intelligence (VTI)",
    entries: [
      { version: "3.0.5", date: "05-05-2026", text: "Updated description in createUiDefinition", contentTypes: [] },
      { version: "3.0.4", date: "29-04-2026", text: "Fixed mainTemplate to use uri instead of concat for VTI URL variables", contentTypes: [] },
      { version: "3.0.3", date: "21-04-2026", text: "Updated createUiDefinition to include connector information", contentTypes: [] },
      { version: "3.0.2", date: "21-04-2026", text: "Fixed issue with the zip file", contentTypes: [] },
      { version: "3.0.1", date: "03-10-2026", text: "Fixed missing data connector information from mainTemplate file", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "16-12-2025", text: "Initial release with Data Connector, Workbook, and Analytic Rules for Visa Threat Intelligence", contentTypes: ["Analytic Rule","Data Connector","Workbook"] },
    ],
  },
  {
    name: "VMRay",
    entries: [
      { version: "3.0.2", date: "13-08-2026", text: "Added whitelist domain feature to Submit-URL-VMRay-Analyzer playbook. Reworked VMRay-Sandbox_Outlook_Attachment playbook to write results to a Log Analytics custom table and create incidents via a scheduled analytics rule, so they surface in both Microsoft Sentinel and Microsoft Defender. Fixed data connector workbook/graph queries to use the ThreatIntelIndicators table instead of the deprecated ThreatIntelligenceIndicator table", contentTypes: ["Data Connector","Playbook","Workbook"] },
      { version: "3.0.1", date: "07-11-2025", text: "Fixed Premium ARM template", contentTypes: [] },
      { version: "3.0.0", date: "23-07-2025", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "VMware Carbon Black Cloud",
    entries: [
      { version: "3.2.2", date: "29-10-2026", text: "Migrated 2 Analytic Rules (CriticalThreatDetected, KnownMalwareDetected) and 1 Workbook (VMwareCarbonBlack) to Microsoft Defender XDR and updated the solution package to V3.1.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.10", date: "03-08-2026", text: "Fixed broken Deploy to Azure Gov button link in Data Connector and Playbooks", contentTypes: ["Data Connector","Playbook"] },
      { version: "3.0.9", date: "12-07-2026", text: "Fixed type mismatch in Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.8", date: "24-03-2026", text: "Deprecate to VMware Carbon Black Cloud (using Azure Function)", contentTypes: [] },
      { version: "3.0.7", date: "24-03-2026", text: "Rename to VMware Carbon Black Cloud via AWS S3(via Codeless Connector Framework)", contentTypes: [] },
      { version: "3.0.6", date: "28-01-2026", text: "Updated all VMware Carbon Black Cloud product page URLs to now point to the new Broadcom URL", contentTypes: [] },
      { version: "3.0.5", date: "22-01-2025", text: "Removed Custom Entity mappings from Analytic rules", contentTypes: ["Analytic Rule"] },
      { version: "3.0.4", date: "19-11-2024", text: "Modified TransformKQL queries of CCP Data Connector", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "28-10-2024", text: "Added Sample Queries to the CCP Data Connector template", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "15-10-2024", text: "Added new CCP Data Connector to the Solution", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "17-04-2024", text: "Added Azure Deploy button for government portal deployments in Data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "19-02-2024", text: "Alterts API integration done in Carbon Black Function App", contentTypes: [] },
    ],
  },
  {
    name: "VMware ESXi",
    alias: "VMWareESXi",
    entries: [
      { version: "3.2.2", date: "22-10-2026", text: "Added Microsoft Defender XDR Custom Detections and Workbook migration support.", contentTypes: ["Workbook"] },
      { version: "3.0.6", date: "25-09-2026", text: "Remove broken VMware ESXi link.", contentTypes: [] },
      { version: "3.0.6", date: "25-09-2026", text: "Update outdated API versions.", contentTypes: [] },
      { version: "3.0.5", date: "03-11-2025", text: "Added new Analytic Rule (VMware ESXi - Root change password) and (VMware ESXi - Multiple Failed SSH Login)", contentTypes: ["Analytic Rule"] },
      { version: "3.0.4", date: "09-10-2025", text: "Added new Analytic Rule (VMware ESXi - SSH Enable on ESXi Host)", contentTypes: ["Analytic Rule"] },
      { version: "3.0.3", date: "02-12-2024", text: "Removed Deprecated Data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "01-08-2024", text: "Update Parser as part of Syslog migration", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "30-04-2024", text: "Repackaged for parser name issue", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "15-04-2024", text: "Updated Parser VMwareESXi.yaml to automatic update applicable logs", contentTypes: ["Parser"] },
    ],
  },
  {
    name: "VMware SD-WAN and SASE",
    entries: [
      { version: "3.0.0", date: "13-03-2024", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "VMware vCenter",
    entries: [
      { version: "3.2.2", date: "22-10-2026", text: "Added Defender XDR Custom Detections and XDR Workbook for VMware vCenter.", contentTypes: ["Workbook"] },
      { version: "3.0.5", date: "13-06-2025", text: "Updating Parser to improve data parsing logic and adjusts entity mappings.", contentTypes: ["Parser"] },
      { version: "3.0.4", date: "03-12-2024", text: "Removed Deprecated Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "18-11-2024", text: "Modified Parser vCenter.yaml for better parsing.", contentTypes: ["Parser"] },
      { version: "3.0.2", date: "09-08-2024", text: "Deprecating Data Connectors.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "27-05-2024", text: "Updated the Data Connector instructions.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "27-07-2023", text: "Corrected the links in the solution.", contentTypes: [] },
    ],
  },
  {
    name: "VMware Workspace ONE",
    entries: [
      { version: "3.0.1", date: "21-07-2026", text: "Promoted VMware Workspace ONE CCF data connector from public preview to GA", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "18-05-2026", text: "First version of the VMware Workspace ONE CCF Connector.", contentTypes: [] },
      { version: "3.0.0", date: "18-05-2026", text: "Added Workspace ONE device inventory ingestion support.", contentTypes: [] },
      { version: "3.0.0", date: "18-05-2026", text: "Added installed application ingestion support using CCF pollers, DCR, and parsers.", contentTypes: ["Parser"] },
    ],
  },
  {
    name: "Votiro",
    entries: [
      { version: "3.0.1", date: "01-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "22-07-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Watchguard Firebox",
    entries: [
      { version: "3.0.0", date: "18-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Web Session Essentials",
    entries: [
      { version: "3.2.2", date: "25-10-2026", text: "Added Defender XDR Custom Detections and XDR Workbooks for Sentinel to Defender XDR migration.", contentTypes: ["Workbook"] },
      { version: "3.0.5", date: "11-09-2026", text: "Added WebSessionEssentialsCustomParser to parse and normalize the tables used in dependent Security Content.", contentTypes: [] },
      { version: "3.0.4", date: "02-09-2026", text: "Added Summarize Web Session Data using Log Ingestion API Playbook", contentTypes: ["Playbook"] },
      { version: "3.0.3", date: "06-06-2024", text: "Updated Entity Mapping Analytic Rule CommandInURL.yaml", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "31-01-2024", text: "Updated the solution to fix Analytic Rules deployment issue", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "02-01-2024", text: "Tagged for dependent Solutions for deployment", contentTypes: [] },
      { version: "3.0.0", date: "11-09-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Web Shells Threat Protection",
    entries: [
      { version: "3.2.2", date: "28-10-2026", text: "Added 3 Defender XDR Custom Detections (MaliciousAlertLinkedWebRequests, PotentialMercury_Webshell, and Supernovawebshell).", contentTypes: [] },
      { version: "3.0.4", date: "10-06-2024", text: "Added missing AMA Data Connector reference in Analytic rules", contentTypes: ["Analytic Rule","Data Connector"] },
      { version: "3.0.3", date: "12-04-2024", text: "Updated Entity Mapping and Query of Analytic Rule Supernovawebshell.yaml and MaliciousAlertLinkedWebRequests.yaml", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "22-02-2024", text: "Tagged for dependent Solutions for deployment", contentTypes: [] },
      { version: "3.0.1", date: "25-10-2023", text: "Changes for rebranding from Microsoft 365 Defender to Microsoft Defender XDR", contentTypes: [] },
      { version: "3.0.0", date: "12-07-2023", text: "Updated Hunting Queries descriptions to meet the 255 character limit.", contentTypes: ["Hunting Query"] },
    ],
  },
  {
    name: "Whisper",
    entries: [
      { version: "3.0.0", date: "13-07-2026", text: "Initial Solution Release.", contentTypes: [] },
      { version: "3.0.0", date: "13-07-2026", text: "Data Connector Whisper Security custom-API connector for the Whisper graph API \\|v 1.0.0", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "13-07-2026", text: "Custom tables WhisperThreatIntel_CL, WhisperInfraContext_CL, WhisperHistory_CL, WhisperASNReputation_CL with their data collection endpoints and rules \\|v 1.0.0", contentTypes: [] },
      { version: "3.0.0", date: "13-07-2026", text: "Ingestion pipelines five scheduled Logic Apps that enrich indicators and watchlists into the custom tables \\|v 1.0.0", contentTypes: [] },
      { version: "3.0.0", date: "13-07-2026", text: "Playbooks ten on-demand enrichment playbooks: ExplainIP, ExplainDomain, ExplainASN, ExplainNetwork, BatchEnrich, CheckAsnReputation, DiscoverCoHosted, GetInfraChain, GetBgpHistory, GetWhoisHistory \\|v 1.0.0", contentTypes: ["Playbook"] },
      { version: "3.0.0", date: "13-07-2026", text: "Analytic Rules eight scheduled detections covering C2 communication, Tor exit-node traffic, newly registered domains on threat ASNs, co-hosted malware clusters, ASN reputation degradation, BGP route anomalies, registrar change anomalies, and unauthorized SPF includes \\|v 1.0.0", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "13-07-2026", text: "Hunting Queries six queries for attack-surface discovery, newly registered domain hunting, shared-infrastructure clustering, pivot analysis, domain-to-ASN migration, and BGP anomalies \\|v 1.0.0", contentTypes: ["Hunting Query"] },
      { version: "3.0.0", date: "13-07-2026", text: "Workbooks five workbooks: External Attack Surface Overview, Infrastructure Threat Landscape, ASN Reputation Monitoring, Domain Registration Anomaly, Incident Enrichment Audit \\|v 1.0.0", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "13-07-2026", text: "Deployment reliability Pinned nested Microsoft.Resources/deployments to apiVersion 2025-04-01 (V3-emitted 2025-07-01 is rejected by ARM at deploy time; older versions fail ARM-TTK recency). createUiDefinition outputs.location uses the standard [location()] (required by ARM-TTK \"Location Should Be In Outputs\"; the marketplace wizard populates it from the Basics blade). Accepts versioned Key Vault secret URIs (.../secrets//).", contentTypes: [] },
      { version: "3.0.0", date: "13-07-2026", text: "Observability Auto-provisions diagnosticSettings (WorkflowRuntime + AllMetrics) on all 10 playbooks and 5 pipelines, routed to the workspace, so IncidentEnrichmentAudit populates without manual customer setup. Added a prerequisite banner in the workbook explaining the first-run latency until AzureDiagnostics receives Logic App records.", contentTypes: ["Playbook","Workbook"] },
      { version: "3.0.0", date: "13-07-2026", text: "Workbook fixes AsnReputationMonitoring — Top Degraded ASNs query rewritten with tuple destructuring of arg_min / arg_max. All 5 workbooks registered in WorkbooksMetadata.json (required for V3 packaging inclusion). IncidentEnrichmentAudit queries now use column_ifexists() for every AzureDiagnostics column so panels parse before the schema is populated.", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "13-07-2026", text: "Certification hardening ARM-TTK sanitizer wraps contentProductId alongside other id fields to satisfy IDs Should Be Derived From ResourceIDs. keyVaultSecretUri parameter standardized to securestring. Added workspaceResourceId as a top-level template output so ARM-TTK's Variables Must Be Referenced rule sees it.", contentTypes: [] },
      { version: "3.0.0", date: "13-07-2026", text: "Release pipeline release.yml sparse-checks-out Azure/Azure-Sentinel@master, runs createSolutionV3.ps1 -VersionMode catalog, then post-processor, then sanitizer, then version stamp (order is load-bearing). Frozen role_seed values in the pipeline table preserve guid()-derived role-assignment names across upgrades.", contentTypes: [] },
      { version: "3.0.0", date: "13-07-2026", text: "Certification feedback fixes (13-07-2026) Logo SVG gradient converted from a CSS class to inline fill attributes (the Azure portal sanitizer strips blocks, which broke rendering). Publisher ID aligned with Partner Center: whisper-security.azure-sentinel-solution-whisper. Support links updated to https://whisper.security/contact.", contentTypes: [] },
    ],
  },
  {
    name: "Whois Freaks",
    alias: "WhoisFreaks",
    entries: [
      { version: "3.0.2", date: "21-10-2026", text: "Fixed Data Connector feed selection, API key handling, duplicate fetches and table retention. Fixed Analytic Rules confidence threshold, NRD burst baseline, parked-domain flag and hourly re-alerting.", contentTypes: ["Analytic Rule","Data Connector"] },
      { version: "3.0.1", date: "16-10-2026", text: "Deployment UI now filters workspaces by the exact resource group and lets the workspace region be reviewed before deployment.", contentTypes: [] },
      { version: "3.0.0", date: "09-10-2026", text: "Initial publication with the CCF threat and NRD feeds and four analytic-rule templates.", contentTypes: [] },
    ],
  },
  {
    name: "WhoisXML API",
    entries: [
      { version: "3.0.1", date: "21-12-2026", text: "Updated the Data Connector page and the solution description to say that the analytic rules install as templates and do not run until you create them. The page now gives the steps.", contentTypes: ["Analytic Rule","Data Connector"] },
      { version: "3.0.0", date: "25-11-2026", text: "Initial release: CCF data connector for Newly Registered Domains 2.0, Threat Intelligence and Bulk Registration Risk; 6 analytic rules matching them against DNS, web proxy, endpoint and email logs; 3 hunting queries; 3 watchlists.", contentTypes: ["Analytic Rule","Hunting Query","Data Connector"] },
    ],
  },
  {
    name: "Windows Firewall",
    entries: [
      { version: "3.2.2", date: "20-04-2026", text: "Added Defender XDR Workbook WindowsFirewall.json for Microsoft Defender portal support", contentTypes: ["Workbook"] },
      { version: "3.0.3", date: "16-07-2025", text: "Changed Data Connector template_WindowsFirewallAma.json to GA", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "07-06-2024", text: "Changed Data Connector description template_WindowsFirewallAma.json", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "27-10-2023", text: "New Data Connector added WindowsFirewallAma", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "19-07-2023", text: "Initial Solution Release", contentTypes: [] },
    ],
  },
  {
    name: "Windows Forwarded Events",
    entries: [
      { version: "3.2.2", date: "20-04-2026", text: "Added Defender XDR Custom Detections for all Analytical Rules.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.1", date: "10-08-2026", text: "Added the missing Analytical Rule and cleaned up empty properties.", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "10-04-2024", text: "Updated entity mappings of Analytical Rule", contentTypes: ["Analytic Rule"] },
    ],
  },
  {
    name: "Windows Security Events",
    entries: [
      { version: "3.2.1", date: "14-10-2026", text: "Added 2 Defender XDR Workbooks (EventAnalyzer.json and IdentityAndAccess.json) alongside the 21 disabled Defender XDR Custom Detections and existing Microsoft Sentinel content in hybrid V3.1 packaging.", contentTypes: ["Workbook"] },
      { version: "3.1.2", date: "12-10-2026", text: "Added 21 disabled Defender XDR Custom Detections with reviewed entity mappings and hybrid V3.1 packaging alongside existing Microsoft Sentinel content. Validation was offline; runtime execution and alert parity were not run.", contentTypes: [] },
      { version: "3.0.13", date: "20-07-2026", text: "Added Analytic Rule WMI Spawning Suspicious Child Process", contentTypes: ["Analytic Rule"] },
      { version: "3.0.12", date: "18-02-2026", text: "Removed external blog reference text from \"Remote Scheduled Task Creation or Update using ATSVC Named Pipe\" and \" Scheduled Task Creation or Update from User Writable Directory\" hunting query description", contentTypes: ["Hunting Query"] },
      { version: "3.0.11", date: "28-01-2026", text: "Updated Analytic Rule to fix the link from the description & Update Analytic Rule NonDCActiveDirectoryReplication - to reduce false positive results", contentTypes: ["Analytic Rule"] },
      { version: "3.0.10", date: "12-01-2026", text: "Update Analytic Rule NonDCActiveDirectoryReplication - fix swapped fields", contentTypes: ["Analytic Rule"] },
      { version: "3.0.9", date: "01-10-2024", text: "Removed kind from Hunting Query [Service installation from user writable directory]", contentTypes: ["Hunting Query"] },
      { version: "3.0.8", date: "23-07-2024", text: "Updated the Workspace type from resource type picker to resource picker in Workbook", contentTypes: ["Workbook"] },
      { version: "3.0.7", date: "12-06-2024", text: "Fixed the bugs from Analytic Rules NRT_execute_base64_decodedpayload.yaml and ADFSRemoteAuthSyncConnection.yaml", contentTypes: ["Analytic Rule"] },
      { version: "3.0.6", date: "16-05-2024", text: "Fixed wrong fieldMappings of Analytic Rules password_not_set.yaml", contentTypes: ["Analytic Rule"] },
      { version: "3.0.5", date: "21-03-2024", text: "Updated Entity Mappings of Analytic Rules", contentTypes: ["Analytic Rule"] },
      { version: "3.0.4", date: "06-03-2024", text: "Added New Hunting Queries", contentTypes: ["Hunting Query"] },
      { version: "3.0.3", date: "19-02-2024", text: "Updated Entity Mapping in Analytical Rule [Non Domain Controller Active Directory Replication]", contentTypes: ["Analytic Rule"] },
      { version: "3.0.2", date: "23-01-2024", text: "Added Sub-Technique in Template", contentTypes: [] },
      { version: "3.0.1", date: "13-12-2023", text: "Updated query in Analytical Rule (AD user enabled and password not set within 48 hours)", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "26-12-2023", text: "Modified text as there is rebranding from Azure Active Directory to Microsoft Entra ID.", contentTypes: [] },
    ],
  },
  {
    name: "Windows Server DNS",
    entries: [
      { version: "3.2.2", date: "21-10-2026", text: "Added Defender XDR Custom Detections for all five Analytic Rules and a Defender XDR Workbook; replaced DnsInventory panel in DNS Workbook with DnsEvents (Sentinel to XDR migration)", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.1", date: "19-03-2024", text: "Updated Entity Mappings of Analytic Rules", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "18-09-2023", text: "Windows DNS Events via AMA Data Connector now General Availability", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "WireX Network Forensics Platform",
    entries: [
      { version: "3.0.1", date: "27-06-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "05-09-2023", text: "Addition of new WireX Network Forensics Platform Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "With Secure Elements CCF",
    alias: "WithSecureElementsCCF",
    entries: [
      { version: "3.0.0", date: "08-06-2026", text: "Initial release. WithSecure Elements data connector built on the Codeless Connector Framework (CCF) and the \"Top computers by infections\" workbook.", contentTypes: ["Data Connector","Workbook"] },
    ],
  },
  {
    name: "WithSecure Elements via Connector",
    alias: "WithSecureElementsViaConnector",
    entries: [
      { version: "3.0.1", date: "01-07-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "31-10-2023", text: "Updated legacy F-Secure links related to the connector installation and event forwarding configuration with WithSecure links", contentTypes: [] },
    ],
  },
  {
    name: "WithSecure Elements via Function",
    alias: "WithSecureElementsViaFunction",
    entries: [
      { version: "3.0.3", date: "29-06-2026", text: "Deprecated. Please use the WithSecure Elements via Codeless Connector Framework (CCF) solution instead.", contentTypes: [] },
      { version: "3.0.2", date: "13-02-2026", text: "Add support of lacking event types. Migrate to Python 3.12.", contentTypes: [] },
      { version: "3.0.1", date: "28-03-2025", text: "Memory overflow fix - process events via batches", contentTypes: [] },
      { version: "3.0.1", date: "28-03-2025", text: "Fix wrong workspace name in sentinel connector installation instruction", contentTypes: [] },
      { version: "3.0.0", date: "22-02-2024", text: "Initial commit - Data Connector based on Azure Function and \"Top computers by infections\" Workbook", contentTypes: ["Data Connector","Workbook"] },
    ],
  },
  {
    name: "Wiz",
    entries: [
      { version: "3.0.2", date: "18-08-2026", text: "Updated the Connector STEP 1 instructions to use a tenant-specific Application (client) ID, so setup works for any Wiz tenant. Clarified that the command output is the service principal object ID.", contentTypes: [] },
      { version: "3.0.1", date: "26-06-2026", text: "Added a new push-based Connector (DCR + RBAC grant): Wiz pushes data to WizIssuesV3_CL, WizDetectionsV3_CL, and WizAuditLogsV3_CL (Issues, Detections, Audit Logs), with no Azure Function to host. Workbook updated to the new tables and columns. The legacy Azure Function connector remains available for existing deployments.", contentTypes: ["Workbook"] },
      { version: "3.0.0", date: "15-07-2024", text: "Updated the queries on the Workbook and Connector to match with the new table names we offer", contentTypes: ["Workbook"] },
      { version: "2.0.0", date: "07-09-2023", text: "Updated Workbook query in Maintemplate", contentTypes: ["Workbook"] },
    ],
  },
  {
    name: "Workday",
    entries: [
      { version: "3.2.1", date: "22-10-2026", text: "Updated the Workday Data Connector to distinguish multi-instance logs using the source API endpoint in AdditionalFields.WorkdayDomain; added an environment summary query and upgrade guidance.", contentTypes: ["Data Connector"] },
      { version: "3.2.0", date: "07-10-2026", text: "Added multi-instance support for the Workday Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.1.0", date: "18-08-2026", text: "Added support for a configurable page size for the Workday data connector and aliases and grid management.", contentTypes: ["Data Connector"] },
      { version: "3.0.3", date: "23-12-2025", text: "Updated page size for the Workday Data connector and configure the query window + updated Data Connector to support dynamic Redirect URI", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "02-04-2025", text: "Updated Data Connector guidelines.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "10-01-2025", text: "Transitioned the CCP Connector to General Availability (GA).", contentTypes: [] },
      { version: "3.0.0", date: "13-03-2024", text: "Initial Solution Release.", contentTypes: [] },
    ],
  },
  {
    name: "Workplace from Facebook",
    entries: [
      { version: "3.0.1", date: "03-05-2024", text: "Repackaged for parser issue fix on reinstall", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "18-04-2024", text: "Updated Dataconnector with step by step guidelines and Added Deploy to Azure Goverment button for Government portal", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "XBOW",
    entries: [
      { version: "3.0.1", date: "08-05-2026", text: "Updated XBOW API version to 2026-04-01. Populated AttackCredits and RecentEvents on assessment events.", contentTypes: [] },
      { version: "3.0.0", date: "17-03-2026", text: "Initial Solution Release. Added XBOW Function App Data Connector. Added Analytic Rules for Critical/High, Medium, Low findings, and Asset Discovery.", contentTypes: ["Analytic Rule","Data Connector"] },
      { version: "3.0.0", date: "17-03-2026", text: "Updated short link.", contentTypes: [] },
    ],
  },
  {
    name: "Xdr Log Raider",
    alias: "XdrLogRaider",
    entries: [
      { version: "3.0.0", date: "13-07-2026", text: "Initial Solution release. Adds the XdrLogRaider Azure Function data connector for Microsoft Defender XDR portal-internal /apiproxy/* telemetry (per-Category Defender__CL tables).", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Xposed Or Not",
    alias: "XposedOrNot",
    entries: [
      { version: "3.0.0", date: "11-11-2026", text: "Initial Solution Release with CCF Data Connector, Parser, Analytic Rule and Workbook", contentTypes: ["Analytic Rule","Data Connector","Workbook","Parser"] },
    ],
  },
  {
    name: "Zero Fox",
    alias: "ZeroFox",
    entries: [
      { version: "3.2.2", date: "17-11-2025", text: "Added New CCF connector.", contentTypes: [] },
      { version: "3.2.1", date: "26-12-2024", text: "Update alerts data connector version that fix issues in fetching updates", contentTypes: ["Data Connector"] },
      { version: "3.2.0", date: "26-09-2024", text: "Changed query parameter in alerts connector for fetching updates", contentTypes: [] },
      { version: "3.1.0", date: "26-07-2024", text: "Updated ZeroFox connector to generate result batches and implemented async Sentinel connector logic", contentTypes: [] },
      { version: "3.0.1", date: "30-04-2024", text: "Fixed Solution Metadata for deployment", contentTypes: [] },
      { version: "3.0.0", date: "04-08-2023", text: "Added Data Connectors for ZeroFox's Alerts and CTI feeds", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Zero Fox Alerts",
    alias: "ZeroFoxAlerts",
    entries: [
      { version: "3.0.1", date: "08-09-2026", text: "Fixed the Data Connector transform that left nine alert fields empty, including severity, timestamp, and entity and asset group details. No table changes; the fix applies to newly collected alerts — existing rows are not backfilled.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "01-04-2026", text: "Added Data Connectors for ZeroFox's Alerts.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Zero Networks",
    alias: "ZeroNetworks",
    entries: [
      { version: "3.0.4", date: "06-09-2026", text: "Updated audit Parser with the latest audit types and enforcement sources and exposed numeric AuditTypeId and EnforcementSourceId columns; corrected audit type and enforcement source labels to match the product; aligned Analytical Rules, Hunting Queries and Workbook with the current parser output; corrected RPC activity TrafficType type in the push Data Connector and fixed the parser reference link in the Workbook", contentTypes: ["Analytic Rule","Hunting Query","Data Connector","Workbook","Parser"] },
      { version: "3.0.3", date: "29-01-2026", text: "Updated audit parser, created CCP Push & Pull connectors", contentTypes: ["Parser"] },
      { version: "3.0.2", date: "17-09-2025", text: "Removed Deprecated Data Connector.", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "06-02-2025", text: "Added missing parameter URI to Solution.", contentTypes: [] },
      { version: "3.0.0", date: "11-12-2024", text: "Updated solution to 3.0.0", contentTypes: [] },
    ],
  },
  {
    name: "Zero Trust (TIC 3.0)",
    alias: "ZeroTrust(TIC3.0)",
    entries: [
      { version: "3.2.2", date: "25-10-2026", text: "Added Defender XDR Custom Detection and Defender Workbook for Zero Trust (TIC 3.0)", contentTypes: ["Workbook"] },
      { version: "3.0.3", date: "19-01-2026", text: "EOP rebrand (updated minor link and link title changes)", contentTypes: [] },
      { version: "3.0.2", date: "11-09-2025", text: "Removed the network map from the workbook.", contentTypes: ["Workbook"] },
      { version: "3.0.1", date: "31-01-2024", text: "Updated the solution to fix Analytic Rules deployment issue", contentTypes: ["Analytic Rule"] },
      { version: "3.0.0", date: "09-11-2023", text: "Changes for rebranding from Azure Active Directory Identity Protection to Microsoft Entra ID Protection", contentTypes: [] },
    ],
  },
  {
    name: "ZeroFox Threat Intelligence",
    entries: [
      { version: "3.0.1", date: "29-09-2026", text: "Fixed the Physical Threats Data Connector, which left the location details and the dataset name empty, and the Indicators Data Connector, which left the event date and event threat type empty. No table changes; the fix applies to newly collected data — existing rows are not backfilled.", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "01-04-2026", text: "Added Data Connectors for ZeroFox's Threat Intelligence.", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Zimperium Mobile Threat Defense",
    entries: [
      { version: "3.2.0", date: "22-10-2026", text: "Added new fields monitor_only & threat_linkto the ZimperiumThreatLogV2_CL and ZimperiumMitigationLogV2_CL table.", contentTypes: [] },
      { version: "3.1.0", date: "11-06-2026", text: "Added new tables ZimperiumIncidentLog_CL and ZimperiumIncidentMitigationLog_CL and corresponding data collection rules to ingest incident logs.", contentTypes: [] },
      { version: "3.0.0", date: "28-04-2026", text: "Added data ingestion support using CCF (Codeless Connector Framework) Push connector.", contentTypes: [] },
    ],
  },
  {
    name: "Zinc Open Source",
    entries: [
      { version: "3.2.2", date: "22-10-2026", text: "Migrated Analytic Rules to Microsoft Defender XDR Custom Detections (V3.1)", contentTypes: ["Analytic Rule"] },
      { version: "3.0.3", date: "30-05-2024", text: "Added missing AMA Data Connector reference in Analytic rules", contentTypes: ["Analytic Rule","Data Connector"] },
      { version: "3.0.2", date: "27-02-2024", text: "Tagged for dependent solutions for deployment", contentTypes: [] },
      { version: "3.0.1", date: "19-12-2023", text: "Corrected typo mistake *Microsoft Windows DNS* to *Windows Server DNS*", contentTypes: [] },
      { version: "3.0.0", date: "25-10-2023", text: "Changes for rebranding from Microsoft 365 Defender to Microsoft Defender XDR", contentTypes: [] },
    ],
  },
  {
    name: "Zoom Reports",
    alias: "ZoomReports",
    entries: [
      { version: "3.2.2", date: "04-12-2026", text: "Added multi-account support in Zoom Reports CCF connector 3.2.2, with account and connection attribution in ZoomV2_CL for new connections. Existing connections continue to collect data without reconfiguration.", contentTypes: [] },
      { version: "3.0.11", date: "15-06-2026", text: "Deprecate Zoom Reports (using Azure Function)", contentTypes: [] },
      { version: "3.0.10", date: "29-04-2026", text: "Bump version to 3.0.10 for a new publishing, same connector content as the previous one", contentTypes: [] },
      { version: "3.0.9", date: "29-04-2026", text: "Update Cloud recording api polling interval to one day with one day delay to reduce duplication", contentTypes: [] },
      { version: "3.0.8", date: "27-04-2026", text: "ZoomReports CCF Connector GA with updated parser", contentTypes: ["Parser"] },
      { version: "3.0.7", date: "18-03-2026", text: "Updated ZoomReports CCF to use a different table name and schema", contentTypes: [] },
      { version: "3.0.6", date: "13-03-2026", text: "Added ZoomReports CCF Connector Public Preview", contentTypes: [] },
      { version: "3.0.5", date: "29-08-2024", text: "Updated the python runtime version to 3.11", contentTypes: [] },
      { version: "3.0.4", date: "26-04-2024", text: "Repackaged for fix on parser in maintemplate to have old parsername and parentid", contentTypes: ["Parser"] },
      { version: "3.0.3", date: "18-04-2024", text: "Repackaged for fix on parser in maintemplate", contentTypes: ["Parser"] },
      { version: "3.0.2", date: "10-04-2024", text: "Added Azure Deploy button for government portal deployments", contentTypes: [] },
      { version: "3.0.1", date: "04-12-2023", text: "Authentication changes for zoom reports with server to server Oauth app", contentTypes: [] },
      { version: "3.0.0", date: "04-07-2023", text: "Fixed broken links for Data Connector & Added Workbook in Solution content", contentTypes: ["Data Connector","Workbook"] },
    ],
  },
  {
    name: "Zscaler Internet Access",
    entries: [
      { version: "3.0.4", date: "14-02-2026", text: "Added 15 new CloudNSS CCF Data connectors, 17 new Workbooks and OAuth2 Playbooks.", contentTypes: ["Data Connector","Playbook","Workbook"] },
      { version: "3.0.3", date: "28-11-2024", text: "Removed Deprecated Data Connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.2", date: "28-06-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.1", date: "03-05-2024", text: "Repackaged for parser issue fix on reinstall", contentTypes: ["Parser"] },
      { version: "3.0.0", date: "16-02-2024", text: "Addition of new Zscaler AMA Data Connector", contentTypes: ["Data Connector"] },
    ],
  },
  {
    name: "Zscaler Private Access (ZPA)",
    entries: [
      { version: "3.2.3", date: "03-12-2026", text: "Fixed the Zscaler - Shared ZPA session Analytic Rule (v1.0.4) and synchronized Defender XDR Custom Detection (v3.2.3)", contentTypes: ["Analytic Rule"] },
      { version: "3.2.2", date: "21-10-2026", text: "Added Defender XDR Custom Detections (10, migrated from the Analytic Rules) and Defender XDR Workbook (migrated from ZscalerZPA workbook); V3.1 packaging.", contentTypes: ["Analytic Rule","Workbook"] },
      { version: "3.0.4", date: "12-01-2026", text: "Updated the ZscalerZPAUnexpectedSessionDuration Analytic Rule", contentTypes: ["Analytic Rule"] },
      { version: "3.0.3", date: "28-08-2025", text: "The parser query now includes additional fields such as SessionID, IPProtocol, ClientCountryCode, and others, improving event parsing and enrichment.", contentTypes: ["Parser"] },
      { version: "3.0.2", date: "08-07-2025", text: "Enhanced Parser logic to improve result filtering.", contentTypes: ["Parser"] },
      { version: "3.0.1", date: "05-12-2024", text: "Removed Deperacted Data connectors", contentTypes: ["Data Connector"] },
      { version: "3.0.0", date: "22-08-2024", text: "Deprecating data connectors", contentTypes: ["Data Connector"] },
    ],
  },
]
