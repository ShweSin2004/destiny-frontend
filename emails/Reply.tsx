import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
  Hr,
  Tailwind,
} from "react-email";

interface FortuneReplyEmailProps {
  recipientName: string;
  originalMessage: string;
  replyMessage: string;
  senderName: string;
}

export default function FortuneReplyEmail({
  recipientName,
  originalMessage,
  replyMessage,
  senderName = "Fortune Reading",
}: FortuneReplyEmailProps) {
  return (
    <Html>
      <Head />

      <Preview>✦ Your Fortune Reading has received a reply</Preview>

      <Tailwind>
        <Body className="m-0 bg-[#050a1f] px-5 py-10 font-sans">
          <Container className="mx-auto max-w-[600px] overflow-hidden rounded-2xl border border-blue-900/60 bg-[#0b1333]">
            {/* Header */}
            <Section className="bg-gradient-to-b from-[#111d4d] to-[#0b1333] px-8 py-10 text-center">
              <Text className="m-0 text-5xl leading-none text-blue-300">☾</Text>

              <Heading className="mb-2 mt-4 text-3xl font-semibold tracking-wide text-blue-100">
                Fortune Reading
              </Heading>

              <Text className="m-0 text-sm tracking-wide text-blue-300/70">
                A message written especially for you
              </Text>
            </Section>

            {/* Main content */}
            <Section className="px-8 py-8">
              <Text className="mb-2 mt-0 text-xl font-semibold text-blue-100">
                Hello, {recipientName} ✨
              </Text>

              <Text className="m-0 text-[15px] leading-7 text-slate-300">
                The cards have spoken, and a new message awaits you. Your
                fortune reading has received a reply from your reader.
              </Text>
            </Section>

            {/* Original Message */}
            <Section className="mx-8 rounded-xl border border-blue-900/70 bg-[#101a3d] px-5 py-5">
              <Text className="m-0 mb-3 text-[11px] font-bold tracking-[2px] text-blue-400">
                ✦ YOUR QUESTION
              </Text>

              <Text className="m-0 text-[15px] italic leading-6 text-slate-300">
                {originalMessage}
              </Text>
            </Section>

            {/* Divider */}
            <Section className="px-8 py-5 text-center">
              <Text className="m-0 text-sm tracking-[6px] text-blue-500/70">
                ✧ · · · ✦ · · · ✧
              </Text>
            </Section>

            {/* Reply */}
            <Section className="mx-8 rounded-xl border border-blue-700/70 bg-gradient-to-br from-[#17285b] to-[#101d46] px-6 py-6">
              <Text className="m-0 mb-4 text-[11px] font-bold tracking-[2px] text-blue-300">
                ✦ YOUR READING
              </Text>

              <Text className="m-0 whitespace-pre-line text-[15px] leading-7 text-blue-50">
                {replyMessage}
              </Text>

              <Hr className="my-6 border-blue-400/20" />

              <Text className="m-0 text-sm leading-6 text-blue-200/70">
                With guidance and light,
                <br />
                <span className="font-semibold text-blue-200">
                  {senderName}
                </span>
              </Text>
            </Section>

            {/* Closing */}
            <Section className="px-8 py-8 text-center">
              <Text className="m-0 text-sm italic leading-6 text-blue-300/70">
                May the path ahead become clearer,
                <br />
                and may you find the answers you seek. 🌙
              </Text>
            </Section>

            {/* Footer */}
            <Section className="border-t border-blue-900/60 bg-[#080e27] px-8 py-7 text-center">
              <Text className="m-0 text-[11px] font-bold tracking-[3px] text-blue-400">
                ✦ FORTUNE READING ✦
              </Text>

              <Text className="mb-4 mt-2 text-xs text-slate-500">
                Trust your intuition. Follow your path.
              </Text>

              <Text className="m-0 text-[10px] leading-4 text-slate-600">
                This reading is intended for reflection and entertainment
                purposes.
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
