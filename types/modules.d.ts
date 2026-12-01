declare module 'html2pdf.js' {
  interface Html2PdfChain {
    set(options: Record<string, unknown>): Html2PdfChain;
    from(element: HTMLElement): Html2PdfChain;
    save(): Promise<void>;
  }
  export default function html2pdf(): Html2PdfChain;
}

declare module 'nodemailer' {
  export interface TransportOptions {
    host: string;
    port: number;
    secure?: boolean;
    auth: {
      user: string;
      pass: string;
    };
  }
  export interface SendMailOptions {
    from: string;
    to: string | string[];
    replyTo?: string;
    subject: string;
    text?: string;
    html?: string;
  }
  export interface Transporter {
    sendMail(mailOptions: SendMailOptions): Promise<unknown>;
  }
  const nodemailer: {
    createTransport(options: TransportOptions): Transporter;
  };
  export default nodemailer;
}
