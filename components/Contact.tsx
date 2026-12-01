import { PaperPlaneTiltIcon } from '@phosphor-icons/react/dist/ssr';

import CopyEmailBtn from '@/components/CopyEmailBtn';

const email = process.env.EMAIL!;
const subject = 'Hello from your portfolio';

const Contact = () => {
  return (
    <form data-reveal action={`mailto:${email}`} method="get" className="flex flex-col gap-4">
      <div className="compose relative rounded-2xl border border-(--accent) bg-(--accent-light)">
        <div className="flex gap-3 px-4 py-3 border-b border-(--accent)/30">
          <span className="w-16 shrink-0 text-(--text-muted)">To</span>
          <span className="truncate">{email}</span>
        </div>

        <div className="flex gap-3 px-4 py-3 border-b border-(--accent)/30">
          <span className="w-16 shrink-0 text-(--text-muted)">Subject</span>
          <span className="truncate">{subject}</span>
          <input type="hidden" name="subject" value={subject} />
        </div>

        <textarea
          name="body"
          aria-label="Message"
          required
          placeholder="Say hi, ask a question, or pitch an idea…"
          className="block w-full h-60 resize-none px-4 py-3 outline-none placeholder:text-(--text-muted) rounded-b-2xl bg-(--bg) bg-center bg-fixed bg-size-[36px_36px] bg-[linear-gradient(to_right,var(--bg-alt)_1px,transparent_1px),linear-gradient(to_bottom,var(--bg-alt)_1px,transparent_1px)]"
        />
      </div>

      <div className="flex gap-x-2 gap-y-3 flex-wrap justify-end">
        <CopyEmailBtn email={email} />

        <button type="submit" className="button">
          <PaperPlaneTiltIcon className="shrink-0" weight="bold" />
          Send email
        </button>
      </div>
    </form>
  );
};

export default Contact;
