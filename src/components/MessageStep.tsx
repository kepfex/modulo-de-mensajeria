import { Grid, Card, CardContent, TextField, Box } from '@mui/material';
import type { CampaignState, ChannelType, MessageContent } from '../types';

interface MessageStepProps {
    campaignData: CampaignState;
    onMessageChange: (channel: ChannelType, field: keyof MessageContent, value: string) => void;
}

export function MessageStep({ campaignData, onMessageChange }: MessageStepProps) {
    const { activeChannels, messages } = campaignData;
    const orderedChannels: ChannelType[] = ['sms', 'email', 'whatsapp'];

    return (
        <Box sx={{ flexGrow: 1, mt: 2 }}>
            <Grid container spacing={3}>
                {orderedChannels
                .filter(channel => activeChannels.includes(channel))
                .map((channel) => (
                    <Grid size={{ xs: 12, md: 4 }} key={channel}>
                        <Card variant="outlined" sx={{ height: '100%' }}>
                            <CardContent>
                                <h6 className='font-semibold'>
                                    Configuración {channel}
                                </h6>
                                {channel === 'email' && (
                                    <TextField
                                        label="Asunto"
                                        fullWidth
                                        margin="normal"
                                        value={messages.email?.subject || ''}
                                        onChange={(e) => onMessageChange('email', 'subject', e.target.value)}
                                    />
                                )}

                                <TextField
                                    label="Mensaje"
                                    fullWidth
                                    multiline
                                    rows={6}
                                    margin="normal"
                                    value={messages[channel]?.body || ''}
                                    onChange={(e) => onMessageChange(channel, 'body', e.target.value)}
                                    helperText="Puedes usar variables como [Nombre] o [fecha]"
                                />
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}