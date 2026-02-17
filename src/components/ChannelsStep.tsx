import { Box, Checkbox, FormControlLabel, FormGroup, Typography } from "@mui/material";
import type { ChannelType } from "../types";

interface ChannelsStepProps {
    activeChannels: ChannelType[];
    onToggleChannel: (channel: ChannelType) => void;
}

export function ChannelsStep({ activeChannels, onToggleChannel }: ChannelsStepProps) {
    const options: { id: ChannelType; label: string }[] = [
        { id: 'sms', label: 'Sms' },
        { id: 'email', label: 'Correo electrónico' },
        { id: 'whatsapp', label: 'Whatsapp' },
    ];

    return (
        <Box>
            <Typography variant="h6" sx={{ mb: 2 }}>Selección de Canales</Typography>
            <FormGroup>
                {options.map((option) => (
                    <FormControlLabel
                        key={option.id}
                        control={
                            <Checkbox
                                checked={activeChannels.includes(option.id)}
                                onChange={() => onToggleChannel(option.id)}
                            />
                        }
                        label={option.label}
                    />
                ))}
            </FormGroup>
        </Box>
    );
}