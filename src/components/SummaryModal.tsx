import { Modal, Box, Typography, Button } from '@mui/material';
import type { CampaignState } from '../types';

interface SummaryModalProps {
    open: boolean;
    onClose: () => void;
    onReset: () => void;
    campaignData: CampaignState;
}

const SummaryModal = ({
    open,
    onClose,
    onReset,
    campaignData
}: SummaryModalProps) => {
    return (
        <Modal
            open={open}
            onClose={onClose}
            sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
            <Box sx={{
                position: 'relative',
                width: { xs: '95%', sm: '80%', md: '600px' },
                maxHeight: '90vh',
                bgcolor: 'background.paper',
                borderRadius: 2,
                boxShadow: 24,
                p: { xs: 2, md: 4 },
                display: 'flex',
                flexDirection: 'column',
                outline: 'none'
            }}>

                <Typography variant="h6" component="h2" sx={{ mb: 2, fontWeight: 'bold' }}>
                    Resumen de Campaña
                </Typography>

                <Box sx={{
                    flexGrow: 1,
                    overflowY: 'auto',
                    backgroundColor: '#f8f9fa',
                    borderRadius: 1,
                    mb: 3,
                    border: '1px solid #e0e0e0',
                    '&::-webkit-scrollbar': { width: '8px' },
                    '&::-webkit-scrollbar-thumb': { bgcolor: '#ccc', borderRadius: '4px' }
                }}>
                    <pre style={{
                        margin: 0,
                        padding: '16px',
                        fontSize: '0.85rem',
                        fontFamily: 'monospace',
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-all',
                        color: '#333'
                    }}>
                        {JSON.stringify(campaignData, null, 2)}
                    </pre>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                    <Button
                        onClick={onClose}
                        color="inherit"
                        variant="outlined"
                    >
                        Cerrar
                    </Button>
                    <Button
                        onClick={() => {
                            onReset();
                            onClose();
                        }}
                        variant='contained'
                        color="primary"
                    >
                        Empezar de nuevo
                    </Button>
                </Box>
            </Box>
        </Modal>
    );
};

export default SummaryModal;