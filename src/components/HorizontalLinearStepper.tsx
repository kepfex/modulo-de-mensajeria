
import { Fragment, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CandidateStep from './CandidateStep';
import type { CampaignState, Candidate, ChannelType, MessageContent, MessagesType, TemplateType } from '../types';
import { toast } from 'react-toastify';
import TemplateStep from './TemplateStep';
import { ChannelsStep } from './ChannelsStep';
import { TEMPLATE_CONTENT } from '../data';
import { MessageStep } from './MessageStep';
import confetti from 'canvas-confetti';
import SummaryModal from './SummaryModal';

const steps = ['Lista de candidatos', 'Plantilla', 'Canales', 'Mensaje'];

export default function HorizontalLinearStepper() {
  const [activeStep, setActiveStep] = useState(0);
  const [campaignData, setCampaignData] = useState<CampaignState>({
    selectedCandidates: [],
    template: 'invitacion',
    activeChannels: [],
    messages: {
      sms: { body: '' },
      email: { subject: '', body: '' },
      whatsapp: { body: '' }
    }
  });
  const [openModal, setOpenModal] = useState(false);

  const handleFinish = () => {

    confetti({
      particleCount: 100,
      spread: 120,
      origin: { y: 0.6 },
    });

    setTimeout(() => {

      setOpenModal(true);
    }, 1200);
  };

  const handleNext = () => {
    if (activeStep === 0 && campaignData.selectedCandidates.length === 0) {
      toast.error("¡Seleccione al menos un candidato!", { position: "bottom-right" });
      return;
    }

    if (activeStep === 2 && campaignData.activeChannels.length === 0) {
      toast.error("¡Seleccione al menos un canal!", { position: "bottom-right" });
      return;
    }

    if (activeStep === 3) {
      const { activeChannels, messages } = campaignData;

      const hasEmptyFields = activeChannels.some((channel) => {
        const msg = messages[channel];
        if (channel === 'email') {
          return !msg?.subject?.trim() || !msg?.body?.trim();
        }
        return !msg?.body?.trim();
      });

      if (hasEmptyFields) {
        toast.error("¡Todos los campos de los mensajes seleccionados deben estar llenos!", {
          position: "bottom-right",
        });
        return;
      }
      handleFinish();

    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };


  const handleReset = () => {
    setActiveStep(0);
    setOpenModal(false);
    setCampaignData({
      selectedCandidates: [],
      template: 'invitacion',
      activeChannels: [],
      messages: {
        sms: { body: '' },
        email: { subject: '', body: '' },
        whatsapp: { body: '' }
      }
    })
  };

  const getStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <CandidateStep
            selectedIds={campaignData.selectedCandidates.map(c => c.id)}
            onToggle={toggleCandidate}
          />
        )
      case 1:
        return (
          <TemplateStep
            value={campaignData.template}
            onChange={handleTemplateChange}
          />
        )
      case 2:
        return (
          <ChannelsStep
            activeChannels={campaignData.activeChannels}
            onToggleChannel={toggleChannel}
          />
        )
      case 3:
        return (
          <MessageStep
            campaignData={campaignData}
            onMessageChange={handleMessageChange}
          />
        );
      default:
        return 'No existe';
    }
  };

  // Selección de candidatos
  const toggleCandidate = (candidate: Candidate) => {
    setCampaignData(prev => {
      const isSelected = prev.selectedCandidates.some(c => c.id === candidate.id)

      if (isSelected) { // Si ya está, lo quitamos
        return {
          ...prev,
          selectedCandidates: prev.selectedCandidates.filter(c => c.id !== candidate.id)
        }
      } else { // Si no está, lo agregamos
        return {
          ...prev,
          selectedCandidates: [...prev.selectedCandidates, candidate]
        }
      }
    })
  }

  // Selección de plantilla
  const handleTemplateChange = (type: TemplateType) => {

    setCampaignData(prev => ({
      ...prev,
      template: type
    }))
  }

  // Selección de canales
  const toggleChannel = (channel: ChannelType) => {
    setCampaignData((prev) => {
      const isAlreadyActive = prev.activeChannels.includes(channel);

      return {
        ...prev,
        activeChannels: isAlreadyActive
          ? prev.activeChannels.filter((c) => c !== channel) // Lo eliminamos
          : [...prev.activeChannels, channel],              // Lo agregamos
      };
    });
  };

  useEffect(() => {
    const content = TEMPLATE_CONTENT[campaignData.template];

    const newMessages = {} as MessagesType;

    // Solo llenamos lo que está actualmente en activeChannels
    campaignData.activeChannels.forEach((channel) => {
      if (channel === 'email') {
        newMessages.email = {
          subject: content.emailSubject,
          body: content.emailBody,
        };
      } else {
        newMessages[channel] = {
          body: content.sms,
        };
      }
    });

    // Sincronizamos el estado
    setCampaignData((prev) => ({
      ...prev,
      messages: newMessages,
    }));

  }, [campaignData.template, campaignData.activeChannels]);

  const handleMessageChange = (channel: ChannelType, field: keyof MessageContent, value: string) => {
    setCampaignData((prev) => ({
      ...prev,
      messages: {
        ...prev.messages,
        [channel]: {
          ...prev.messages[channel],
          [field]: value,
        },
      },
    }));
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label) => {

          return (
            <Step key={label}>
              <StepLabel >{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            Se enviarón los mensajes - ¡ya has terminado!
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button variant='contained' onClick={handleReset}>
              Resetear
            </Button>
          </Box>
        </Fragment>
      ) : (
        <Fragment>
          <Box sx={{ py: 3 }}>
            {/* Renderiza contenido por steps */}
            {getStepContent(activeStep)}
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Volver
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />

            <Button
              variant='contained'
              onClick={handleNext}
            >
              {activeStep === steps.length - 1 ? 'Enviar' : 'Siguiente'}
            </Button>
          </Box>
        </Fragment>
      )}

      {/* Componente Modal Resumen */}
      <SummaryModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onReset={handleReset}
        campaignData={campaignData}
      />
    </Box>
  );
}
