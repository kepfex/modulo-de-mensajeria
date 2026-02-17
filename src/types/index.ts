export type TemplateType = 'invitacion' | 'recordatorio' | 'personalizado';
export type ChannelType = 'sms' | 'email' | 'whatsapp'

export interface Candidate {
    id: number;
    name: string;
}

export interface MessageContent {
  subject?: string;
  body: string; 
}

export type MessagesType =  Record<ChannelType, MessageContent>;

export interface CampaignState {
  selectedCandidates: Candidate[];
  template: TemplateType;   
  activeChannels: ChannelType[];
  messages: MessagesType
}