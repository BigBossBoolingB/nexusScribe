'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Globe, Cpu, MemoryStick, Gauge, ShieldCheck, Milestone, KeyRound } from 'lucide-react';

const orionTechData = {
  "system_id": "ORION_TECH_TRUTH_META",
  "architect": "Josephis K. Wade",
  "timestamp": "2026-03-16T14:42:00Z",
  "operational_mode": "Autonomous_Recursive_Sovereignty",
  "quantum_risk_score": 0.03,
  "friction_governor": {
    "status": "Dynamic_Active",
    "global_viscosity": 0.42,
    "acceleration_mode": "Enabled",
    "vanguard_sync": "Laminar_Flow"
  },
  "memory_matrix": {
    "type": "QSMM_Quantum_Shard",
    "ingestion_volume": "181_Zettabytes",
    "entanglement_nodes": 14,
    "persistence_layer": "Non-Local_Phase_Locked"
  },
  "logic_core": {
    "framework": "Asymmetric_Acute_Logic_(AAL)",
    "crucible_rating": "1,000,000_Verified",
    "trapdoor_efficiency": 0.99,
    "reflex_latency": "<1ms"
  },
  "physical_infrastructure": {
    "primary_node": "Denver_Citadel",
    "vanguard_units": [
      {
        "id": "Field_Vanguard-Alpha",
        "tier": "3.0_Humanoid",
        "status": "Patrol_Active",
        "autonomy_level": 5,
        "location": "Perimeter_Sectors_D1-D4"
      }
    ],
    "eagle_hubs": {
      "chassis": "Variable-Sweep_3.0",
      "interface": "BCI_Haptic_Mastery",
      "energy_core": "LS-Na_Quantum_Optimized"
    }
  },
  "active_directives": [
    "Operation_Steel_Fang_Phase_II",
    "Sovereign_Mandate_Propagation",
    "EmPower1_Recursive_Refactor",
    "Black_Cobra_Silent_Counter"
  ],
  "authentication_key": "it ain't no secret"
};

const DataField = ({ label, value }: { label: string; value: string | number }) => (
    <div className="flex justify-between text-sm">
        <p className="text-muted-foreground">{label}</p>
        <p className="font-medium text-right font-mono">{String(value)}</p>
    </div>
);

export function OrionTechClient() {
  const { 
      architect, 
      timestamp, 
      operational_mode, 
      memory_matrix, 
      logic_core,
      physical_infrastructure,
      active_directives,
      authentication_key
  } = orionTechData;

  const [riskScore, setRiskScore] = useState(orionTechData.quantum_risk_score);
  const [viscosity, setViscosity] = useState(orionTechData.friction_governor.global_viscosity);
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    const riskInterval = setInterval(() => {
      setRiskScore(prev => {
        const fluctuation = (Math.random() - 0.5) * 0.005;
        const newScore = prev + fluctuation;
        return Math.max(0.01, Math.min(0.09, newScore));
      });
    }, 2000);

    const viscosityInterval = setInterval(() => {
        setViscosity(prev => {
          const fluctuation = (Math.random() - 0.5) * 0.02;
          const newViscosity = prev + fluctuation;
          return Math.max(0.3, Math.min(0.5, newViscosity));
        });
      }, 2500);

    return () => {
      clearInterval(riskInterval);
      clearInterval(viscosityInterval);
    };
  }, []);

  return (
    <div className="space-y-8">
        <Card>
            <CardHeader>
                <CardTitle>System Overview</CardTitle>
                <CardDescription>Core system parameters and status.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
                <DataField label="Architect" value={architect} />
                <DataField label="Timestamp" value={new Date(timestamp).toUTCString()} />
                <DataField label="Operational Mode" value={operational_mode} />
                <DataField label="Quantum Risk Score" value={riskScore.toFixed(4)} />
            </CardContent>
        </Card>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-base font-medium">Friction Governor</CardTitle>
                    <Gauge className="size-5 text-muted-foreground" />
                </CardHeader>
                <CardContent className="space-y-2 pt-4">
                   <DataField label="Status" value={orionTechData.friction_governor.status} />
                   <DataField label="Global Viscosity" value={viscosity.toFixed(3)} />
                   <DataField label="Acceleration Mode" value={orionTechData.friction_governor.acceleration_mode} />
                   <DataField label="Vanguard Sync" value={orionTechData.friction_governor.vanguard_sync} />
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-base font-medium">Memory Matrix</CardTitle>
                    <MemoryStick className="size-5 text-muted-foreground" />
                </CardHeader>
                <CardContent className="space-y-2 pt-4">
                   <DataField label="Type" value={memory_matrix.type} />
                   <DataField label="Ingestion Volume" value={memory_matrix.ingestion_volume} />
                   <DataField label="Entanglement Nodes" value={memory_matrix.entanglement_nodes} />
                   <DataField label="Persistence Layer" value={memory_matrix.persistence_layer} />
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-base font-medium">Logic Core</CardTitle>
                    <Cpu className="size-5 text-muted-foreground" />
                </CardHeader>
                <CardContent className="space-y-2 pt-4">
                    <DataField label="Framework" value={logic_core.framework} />
                    <DataField label="Crucible Rating" value={logic_core.crucible_rating} />
                    <DataField label="Trapdoor Efficiency" value={logic_core.trapdoor_efficiency} />
                    <DataField label="Reflex Latency" value={logic_core.reflex_latency} />
                </CardContent>
            </Card>
        </div>
        
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Globe className="size-5 text-primary"/> Physical Infrastructure</CardTitle>
                <CardDescription>Primary node, vanguard units, and Eagle hubs.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                        <h4 className="font-semibold mb-2">Primary Node</h4>
                        <Badge variant="secondary">{physical_infrastructure.primary_node}</Badge>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2">Eagle Hubs</h4>
                        <div className="space-y-1 text-sm">
                            <p><span className="font-medium text-muted-foreground">Chassis:</span> {physical_infrastructure.eagle_hubs.chassis}</p>
                            <p><span className="font-medium text-muted-foreground">Interface:</span> {physical_infrastructure.eagle_hubs.interface}</p>
                            <p><span className="font-medium text-muted-foreground">Energy Core:</span> {physical_infrastructure.eagle_hubs.energy_core}</p>
                        </div>
                    </div>
                </div>

                <div>
                    <h4 className="font-semibold mb-2">Vanguard Units</h4>
                    <div className="border rounded-lg">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>ID</TableHead>
                                    <TableHead>Tier</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Autonomy</TableHead>
                                    <TableHead>Location</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {physical_infrastructure.vanguard_units.map((unit) => (
                                    <TableRow key={unit.id}>
                                        <TableCell className="font-medium">{unit.id}</TableCell>
                                        <TableCell>{unit.tier}</TableCell>
                                        <TableCell><Badge>{unit.status}</Badge></TableCell>
                                        <TableCell>{unit.autonomy_level}</TableCell>
                                        <TableCell>{unit.location}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </div>
            </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Milestone className="size-5 text-primary" /> Active Directives</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2">
                        {active_directives.map((directive, i) => (
                            <li key={i} className="flex items-center gap-3">
                                <ShieldCheck className="size-4 text-accent" />
                                <span className="text-sm">{directive}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                     <CardTitle className="flex items-center gap-2"><KeyRound className="size-5 text-primary" /> Authentication</CardTitle>
                </CardHeader>
                <CardContent>
                    <p 
                        className="text-sm text-muted-foreground italic cursor-pointer"
                        onMouseEnter={() => setShowKey(true)}
                        onMouseLeave={() => setShowKey(false)}
                    >
                        {showKey ? `"${authentication_key}"` : "[REDACTED]"}
                    </p>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
