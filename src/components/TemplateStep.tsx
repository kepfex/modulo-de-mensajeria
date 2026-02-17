import { Box, FormControl, FormControlLabel, Radio, RadioGroup, Typography } from "@mui/material"
import type { TemplateType } from "../types"

type TemplateStepProps = {
  value: TemplateType
  onChange: (type: TemplateType) => void
}
export default function TemplateStep({ value, onChange }: TemplateStepProps) {
  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Selección de Plantilla
      </Typography>
      <FormControl>
        <RadioGroup
          value={value}
          onChange={(e) => onChange(e.target.value as TemplateType)}
        >
        <FormControlLabel value="invitacion" control={<Radio />} label="Invitación" />
        <FormControlLabel value="recordatorio" control={<Radio />} label="Recordatorio" />
        <FormControlLabel value="personalizado" control={<Radio />} label="Personalizado" />
      </RadioGroup>
    </FormControl>
    </Box >
  )
}
