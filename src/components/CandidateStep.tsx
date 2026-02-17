import { Box, Checkbox, FormControlLabel, Typography } from "@mui/material";
import { CANDIDATE_LIST } from "../data";
import type { Candidate } from "../types";

type CandidateStepProps = {
    selectedIds: number[]
    onToggle: (candidate: Candidate) => void
}
export default function CandidateStep({ selectedIds, onToggle }: CandidateStepProps) {
    return (
        <Box>
            <Typography variant="h6" sx={{ mb: 2 }}>Selecciona los candidatos</Typography>
            {CANDIDATE_LIST.map((candidate) => (
                <Box key={candidate.id} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <FormControlLabel
                        control={<Checkbox
                            checked={selectedIds.includes(candidate.id)}
                            onChange={() => onToggle(candidate)}
                        />}
                        label={candidate.name}
                    />
                </Box>
            ))}
        </Box>
    )
}
