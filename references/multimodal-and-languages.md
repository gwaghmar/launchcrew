# Files, images, voice and languages

Rules for input that is not plain English text: uploaded files, images, speech, and other languages. Every source is dated 2026-10-17 to 2026-11-16, or is a live official doc with in-window proof. Limits are per provider and change often: read them from config, not from this file.

See also app-behavior.md section 6 (attachments and dictation in the composer) and mobile.md sections 1 to 5 (phones).

## 1. Upload limits to enforce before the request is sent
Check size, count and type in the app. A request over a limit fails after the user has waited.

| Limit | Claude API | Gemini API | OpenAI API |
|---|---|---|---|
| Request or file size | 128 MB per request on the first-party API | PDF up to 50MB | not read |
| PDF pages | 600 per request (100 when the context window is under 1M tokens) | 1000 pages | not read |
| Images per request | 600 (100 for models with a 200k-token context window); 20 per message on claude.ai | not read | not read |
| One image | 10 MB base64 (5 MB on Amazon Bedrock), at most 8000x8000 px | not read | not read |
| Stored file (Files API) | 500 MB per file, 1 TB per organization | not read | not read |

Table sources: Claude PDF, vision and Files API docs; Gemini document docs (all read 2026-11-16, official doc). "not read" means no source that passed the date check was read for that cell. The OpenAI file inputs doc was read but its date could not be proven, so no OpenAI number is given.

- The Claude request limit rose from 32 MB to 128 MB on October 28, 2026. Older numbers on the web are stale. (Claude API release notes, Oct 2026)
- Claude size and page limits apply to the whole request payload, not to one file. Count the other content you send with the PDF. (Claude PDF docs, read 2026-11-16, official doc)
- Limits differ by cloud. Amazon Bedrock and Claude on Google Cloud (Google managed) take base64 sources only, and Bedrock caps one image at 5 MB. Keep limits per platform in config. (Claude vision docs, read 2026-11-16, official doc)
- Above 20 images in one Claude request a stricter per-image size limit applies to every image. The count includes images from earlier turns that you resend and images inside `tool_result`. Resize so neither side exceeds 3,000 px, or keep to 20 or fewer image and document blocks. (Claude vision docs, read 2026-11-16, official doc)
- Accepted Claude image types: JPEG, PNG, GIF, WebP. Animations are not supported; only the first frame is used, so an animated GIF is read as one still image. (Claude vision docs, read 2026-11-16, official doc)
- Claude needs a standard PDF with no password or encryption. Catch a locked PDF in the app before sending. (Claude PDF docs, read 2026-11-16, official doc)
- Gemini's 50MB or 1000 pages limit applies to inline data and to Files API uploads alike. (Gemini document docs, read 2026-11-16, official doc)

## 2. What the model gets from each file type
The same file is read in different ways by different providers. Tell the user what was and was not read.

- Claude turns each PDF page into an image and also extracts its text. Text costs about 1,500 to 3,000 tokens per page, plus the image cost of the page. (Claude PDF docs, read 2026-11-16, official doc)
- Claude `document` blocks take PDF and plain text only. `.txt`, `.csv` and `.md` go in as `text/plain`. `.xlsx` and `.docx` are not supported: convert them to text or PDF first. (Claude PDF docs, read 2026-11-16, official doc)
- A `.docx` with pictures: convert it to PDF first so the pictures are parsed and citations work. (Claude Files API docs, read 2026-11-16, official doc)
- To analyse a dataset, do not paste it as text. Upload it for the code execution tool with a `container_upload` block. (Claude Files API docs, read 2026-11-16, official doc)
- Gemini reads DOCX, DOTX, ODT and PPTX as text (plus embedded images for DOCX and PPTX). Pages are not rendered, so layout and charts may be lost. (Gemini document docs, read 2026-11-16, official doc)
- Gemini renders DOC, PPT and ODP as page images, so layout and charts are seen. PPT, ODP and ODS support was added on November 5, 2026. (Gemini API changelog, Nov 2026)
- Gemini reads ONLY THE FIRST SHEET of XLSX, XLS and ODS. XLSX and XLS become CSV: values, no formulas, no formatting. Other sheets are ignored. Warn the user, or split the workbook into one file per sheet. (Gemini document docs, read 2026-11-16, official doc)
- Gemini reads TXT, Markdown and HTML as pure text. Charts, diagrams and tags are lost. (Gemini document docs, read 2026-11-16, official doc)
- Claude does not read image metadata. Do not expect it to see EXIF dates or locations. (Claude vision docs, read 2026-11-16, official doc)
- Count PDF pages by parsing the file. Claude Code fixed a bug where a PDF's own metadata made the page count too low. (Claude Code release notes v2.1.317, Nov 2026, official product changelog)

## 3. Large, dense or scanned files
- A dense PDF (small fonts, complex tables, heavy graphics) can fill the context window before the page limit. A large PDF can fail before the page limit even through the Files API. Split it into sections. (Claude PDF docs, read 2026-11-16, official doc)
- Each PDF page is processed as an image, so downsample embedded images in big files. (Claude PDF docs, read 2026-11-16, official doc)
- PDF reading relies on Claude's vision, so the vision limits apply to scans. Check before sending: text is clear and legible, pages are upright, fonts are standard. Claude can make mistakes on low-quality, rotated, or very small images under 200 pixels. (Claude PDF docs and Claude vision docs, read 2026-11-16, official doc)
- Gemini gives the same two checks: rotate pages to the correct orientation and avoid blurry pages. (Gemini document docs, read 2026-11-16, official doc)
- Put the PDF or image BEFORE the question text in a Claude request. Refer to pages by the page number the PDF viewer shows. (Claude PDF docs, read 2026-11-16, official doc)
- Gemini agrees for a single page: place the text prompt after the page. (Gemini document docs, read 2026-11-16, official doc)
- Label several images as `Image 1:`, `Image 2:` so prompts and follow-ups can name them. (Claude vision docs, read 2026-11-16, official doc)
- Image cost on Claude: `ceil(width / 28) x ceil(height / 28)` visual tokens. A 1000x1000 px image costs 1,296 tokens. (Claude vision docs, read 2026-11-16, official doc)
- High-resolution models (Claude 4.7 and later) keep up to 2,576 px on the long edge and 4,784 visual tokens; other models 1,568 px and 1,568. High resolution can use roughly three times more tokens. Downsample when the task does not need the detail. (Claude vision docs, read 2026-11-16, official doc)
- Resize before upload when you can: it cuts latency. Heavy JPEG compression can make text unreadable, so look at the real images you send. (Claude vision docs, read 2026-11-16, official doc)
- In a multi-turn chat, base64 images are resent in full on every turn. Upload once to the Files API and send the `file_id`. (Claude vision docs, read 2026-11-16, official doc)
- When a session holds more images than fit in one request, remove older images and compact. Do not fail every turn. Tell the model whether it already saw a dropped image. (Claude Code release notes v2.1.314 and v2.1.321, Oct and Nov 2026, official product changelog)
- For a document you ask about many times, cache it with prompt caching. For bulk jobs, use the batch API. (Claude PDF docs, read 2026-11-16, official doc)
- Gemini counts each document page as 258 tokens and scales large pages down to 3072 x 3072. Sending bigger scans buys nothing. (Gemini document docs, read 2026-11-16, official doc)

## 4. Upload and file errors
Map each provider error to one plain message and one action. Safe error categories: app-behavior.md section 4.

| Claude error | Meaning | Tell the user |
|---|---|---|
| 413 File too large | Over the 500 MB file limit | The size limit and "split or compress the file" |
| 400 Invalid file type | Type does not match the block (image in a document block) | Which types are accepted |
| 400 Exceeds context window size | File is larger than the model can read | "Too long to read at once. Split it." |
| 400 Storage limit exceeded | Organization hit the 1 TB limit | Internal alert, not a user problem |
| 400 Invalid file name | Name is not 1 to 255 characters or has forbidden characters | Rename and retry |
| 404 File not found | Wrong `file_id` or no access. Content of an expired file also returns 404 | Upload again |
| `invalid_request_error` naming "many-image requests" | More than 20 images and one is too big | Resize, or send fewer |

(Claude Files API docs and Claude vision docs, read 2026-11-16, official doc) The "Tell the user" column is this skill's wording, not the source's.

- Show the limit the API returned, not a number hard-coded in the app. Claude Code showed "2000px" when the API limit was different. (Claude Code release notes v2.1.318, Nov 2026, official product changelog)
- Never drop part of an upload silently. Say how much was not read and how to read the rest. Claude Code fixed a silent cut of PDF text past 100,000 characters. (Claude Code release notes v2.1.314, Oct 2026, official product changelog)
- If only some attachments are sent, say which were left out. Claude Code now tells Claude when attachments past the first 20 were left out, and when a file could not be saved because the disk was full. (Claude Code release notes v2.1.311, Oct 2026, official product changelog)
- Oversized images are downscaled without an error by default. Where exact pixels matter (coordinates), set `"oversized_image": "error"` to get an error instead. Images returned to the computer use tool in a `tool_result` are rejected, not downscaled: resize them yourself. (Claude vision docs, read 2026-11-16, official doc)
- File-related Claude API calls are limited to about 500 requests per minute. Throttle bulk uploads. (Claude Files API docs, read 2026-11-16, official doc)

## 5. File storage, tenants and expiry
- Files in the Claude Files API are scoped to the WORKSPACE, not to a user or a chat. Any API key in the workspace can read any file. (Claude Files API docs, read 2026-11-16, official doc)
- Never accept a `file_id` from an end user or other untrusted source. One user could read another user's upload. Look the file up on your server from the signed-in user. (Claude Files API docs, read 2026-11-16, official doc)
- Multi-tenant app: one workspace per tenant. The limit is 100 workspaces per organization. (Claude Files API docs, read 2026-11-16, official doc)
- Set `expires_in_seconds` at upload: 3,600 (1 hour) to 7,776,000 (90 days). It cannot be changed later. (Claude Files API docs, read 2026-11-16, official doc)
- Expiry is not guaranteed deletion. Content may be kept for a limited time for safety review and metadata stays visible for up to 30 days. For a user's delete request, call DELETE. (Claude Files API docs, read 2026-11-16, official doc)
- A deleted file cannot be recovered. A file cannot be edited or renamed: upload a new one and delete the old. (Claude Files API docs, read 2026-11-16, official doc)
- HIPAA eligibility covers PDFs sent inline in the Messages API, not PDFs sent through the Files API. (Claude PDF docs, read 2026-11-16, official doc)
- Files you upload cannot be downloaded back from the Files API. Keep your own copy if the user must get the original again. (Claude Files API docs, read 2026-11-16, official doc)

## 6. Limits of image understanding to design around
- Claude will not name people in images. Do not build a feature that needs it. (Claude vision docs, read 2026-11-16, official doc)
- Counts of objects are approximate, worse with many small objects. Coordinates are approximate: verify before use. (Claude vision docs, read 2026-11-16, official doc)
- Not for complex diagnostic scans such as CT or MRI. Output is not medical advice. (Claude vision docs, read 2026-11-16, official doc)
- High-stakes image reading needs human review. Do not use it for tasks that need perfect precision without human oversight. (Claude vision docs, read 2026-11-16, official doc)

## 7. Voice: architecture and turn taking
- Pick the audio design first. Full duplex with a separate backend (GPT-Live): the user can keep talking while backend work runs. One speech-to-speech model (Realtime API). Chained pipeline (speech to text, agent, text to speech): use it when each stage must be inspected, for example a policy check before any speech. (OpenAI voice docs, read 2026-11-16, official doc)
- Keep speaking style in the voice model's prompt and business rules in the backend prompt. Permissions and business records stay in your app. (OpenAI voice docs, read 2026-11-16, official doc)
- Interruption (barge-in): a prompt can ask the model to yield, but it gives no exact control. The model may keep speaking briefly after an interruption. Test short interjections ("stop", "wait") and longer requests with the voice you ship. (OpenAI voice docs, read 2026-11-16, official doc)
- If speech must stop at once or stay silent, enforce it in the audio player your app controls, not in the prompt. (OpenAI voice docs, read 2026-11-16, official doc)
- Write two separate rules: when the assistant may interrupt, and how it yields when the user interrupts. (OpenAI voice docs, read 2026-11-16, official doc)
- Backchannels ("mm-hm") are tuned apart from acknowledgments ("Got it"). A rule that bans all overlapping speech also removes backchannels. (OpenAI voice docs, read 2026-11-16, official doc)
- If tests show the assistant reacts to pauses or noise, add: "Keep listening while the user pauses to think. Do not treat a cough, music, or nearby conversation as a new request." Add it only when tests show the need. (OpenAI voice docs, read 2026-11-16, official doc)
- For an unclear name, date or number, ask one focused question ("Was the last letter B or D?") and carry the correction into the next backend request. (OpenAI voice docs, read 2026-11-16, official doc)
- Decide how much the assistant talks during tool calls: quiet, or brief progress updates. Progress and result updates sent to the voice model are plain text of at most 500 tokens. (OpenAI voice docs, read 2026-11-16, official doc)
- A spoken correction ("Actually, Friday instead") is a new version of the task. Record Friday as current, clear the Thursday confirmation, raise the version number, and discard results that belong to the old version. Check the real status before saying "cancelled". (OpenAI voice docs, read 2026-11-16, official doc)
- Guardrails: checks run beside the speech. A corrective instruction cannot take back audio already heard. If every reply must pass a check before it is heard, put the check in the playback path. A spoken refusal does not enforce anything: block the tool in code. (OpenAI voice docs, read 2026-11-16, official doc)

## 8. Voice: transcripts, captions, microphone, text fallback
- Append transcript fragments exactly as received and keep each one's speaker, `start_ms` and `end_ms`. There is no "turn complete" event: your app decides how to group text into bubbles. (OpenAI voice docs, read 2026-11-16, official doc)
- Both sides can speak at once. Update the two captions independently so the user's bubble keeps growing while the assistant says "Sure". (OpenAI voice docs, read 2026-11-16, official doc)
- Show backend progress apart from spoken captions. Do not use transcript time as playback time: track playback in your player. (OpenAI voice docs, read 2026-11-16, official doc)
- A gap between transcript events is not proof of silence. It may be network delay. (OpenAI voice docs, read 2026-11-16, official doc)
- Mute keeps the session running: the model can still speak and work continues. Wait for the mute acknowledgment before showing "muted". Stop local recording with your own mic control. (OpenAI voice docs, read 2026-11-16, official doc)
- Keep typed input connected to the same backend task. A typed correction is an update to the same task, not a new one. (OpenAI voice docs, read 2026-11-16, official doc)
- Dictation that stops by itself must say why and that the text so far is kept. Claude Code stops after 15 seconds without recognized speech or at a 2-minute limit, and shows a notice on the mic button. (Claude Code release notes v2.1.307, Oct 2026, official product changelog)
- "No audio detected" must say where to pick the microphone. (Claude Code release notes v2.1.325, Nov 2026, official product changelog)
- Route images and screen context to a vision-capable backend and return text to the voice model. (OpenAI voice docs, read 2026-11-16, official doc)

## 9. Voice: greeting, disclosure, long and idle sessions, errors
- A prompted greeting may be reworded or not spoken at all. An acknowledgment event does not prove speech or playback. (OpenAI voice docs, read 2026-11-16, official doc)
- A disclosure needs exact words. Use the instruction channel (`session.instructions.append`), not commentary, which may paraphrase. For exact wording and a known end point, play a verified recording through your app. Mark it delivered only after you checked playback. (OpenAI voice docs, read 2026-11-16, official doc) The legal duty to disclose: memory-and-privacy.md, section D.
- Test greetings in every language you support, and with the caller speaking over the greeting. (OpenAI voice docs, read 2026-11-16, official doc)
- Long calls lose detail. GPT-Live holds 128,000 tokens; above 90% it restarts the voice engine with your instructions and up to 8,192 tokens of history. Keep facts, confirmed actions and task state in your app and re-send what matters. (OpenAI voice docs, read 2026-11-16, official doc)
- Close the voice session when idle and during long backend tasks. Use a timeout based on audio activity, playback and app use, and allow for reading or thinking pauses. Save session id, context and task state first. (OpenAI voice docs, read 2026-11-16, official doc)
- A closed session cannot listen. Offer a "Resume conversation" button or push-to-talk. If you restart on local speech detection, buffer the first words until the new session is ready. (OpenAI voice docs, read 2026-11-16, official doc)
- When a long task ends while voice is closed, a backend completion event may start a new session and tell the user the result is ready. (OpenAI voice docs, read 2026-11-16, official doc)
- After a restart, check outstanding backend operations so a completed action is not repeated, and make sure late results from the old session cannot overwrite newer work. (OpenAI voice docs, read 2026-11-16, official doc)
- Tell apart three things: a rejected command, a failed connection, a completed session. Moderation can cut the audio without ending the session, so keep handling errors while audio plays. (OpenAI voice docs, read 2026-11-16, official doc)
- Read the close reason: `close_requested`, `expired`, `content`, `remote_hangup`, `connection_lost`. Use it to pick the message and the recovery step. (OpenAI voice docs, read 2026-11-16, official doc)

## 10. Voice: evals and latency
- Test the conversation AND the finished task. For a booking, listen to the confirmation and check the right appointment was saved. A spoken confirmation must match a completed action. (OpenAI voice docs, read 2026-11-16, official doc)
- Score four things apart: task and tool outcomes; timing (silence, overlap, yielding to interruptions, corrections during backend work); speech and language (accents, background noise, language switches, names, numbers); session reliability (connection failures, dropped audio, timeouts). (OpenAI voice docs, read 2026-11-16, official doc)
- Build up in three stages. Crawl: synthetic speech, single turn, fixed audio. Walk: replay real recordings. Run: a simulated caller in multi-turn talks with interruptions and changed requirements. Add human listening for pronunciation and pace. (OpenAI voice docs, read 2026-11-16, official doc)
- Latency: measure the wait for a USEFUL spoken answer, at median and 95th percentile. Time "I'm checking" apart from the real answer. Track backend time apart from audio time. Change one factor per test. (OpenAI voice docs, read 2026-11-16, official doc)
- Check that a faster setup did not lower task success, tool correctness or interruption handling. (OpenAI voice docs, read 2026-11-16, official doc)

## 11. Languages other than English
- State the reply language in the system prompt. The model can infer it, but an explicit line is more reliable and holds across turns. (Claude multilingual docs, read 2026-11-16, official doc)
- If the user picks a language in the app, put that choice into the system prompt. Do not leave it to detection from the message. (Claude multilingual docs, read 2026-11-16, official doc)
- For translation, name both languages: "Translate the user's message from German to Korean. Respond with only the translation." (Claude multilingual docs, read 2026-11-16, official doc)
- Send text in its native script, not transliterated. (Claude multilingual docs, read 2026-11-16, official doc)
- For natural wording ask for "idiomatic speech as if it were a native speaker". Translation alone misses cultural and regional context. (Claude multilingual docs, read 2026-11-16, official doc)
- Quality falls with model size and with low-resource languages. On Global-MMLU (42 languages), as a share of each model's English score: Yoruba is 98.5% on Claude Fable 5.2 but 87.0% on Claude Haiku 5.5; Swahili is 94.0% on Haiku 5.5. Do not route low-resource languages to the smallest model without testing. (Claude multilingual docs, read 2026-11-16, official doc)
- That table compares languages within one model. Gaps under about 1 percentage point are noise. It is a benchmark, not your task: measure output quality in each language you support. (Claude multilingual docs, read 2026-11-16, official doc)
- LLM judges: a judge prompt tuned on English does not transfer. In a study of 9 prompting strategies, 4 open-weight judges and 27 languages, the choice of judge model mattered more than the prompting strategy, effects reversed between judges, and stability was worse in low-resource languages. Validate the judge model and its prompt for each language and task you evaluate. (arXiv 2610.31172, Oct 2026, research, abstract only)
- Report eval scores per language. Aggregate reporting hid the weak languages in that study. (arXiv 2610.31172, Oct 2026, research, abstract only)
- Voice: write the prompt and examples in the language the assistant should speak, and give pronunciations that matter. Greet in the app's chosen language until the caller speaks. (OpenAI voice docs, read 2026-11-16, official doc)
- Voice evals: score speech recognition apart from output language choice, and include language switches mid-call. (OpenAI voice docs, read 2026-11-16, official doc)
- Test keyboard shortcuts under non-Latin layouts. Claude Code's dictation shortcut (Ctrl+D) did nothing under Russian, Greek or Hebrew layouts until fixed. (Claude Code release notes v2.1.314, Oct 2026, official product changelog)

## 12. AI-made media: labels and provenance
- Do not ask a vision model whether an image is AI-made and show the answer as a label. Claude cannot determine this and may be wrong. (Claude vision docs, read 2026-11-16, official doc)
- Media files Claude makes with the code execution tool on the Claude API carry signed C2PA Content Credentials when downloaded. (Claude Files API docs, read 2026-11-16, official doc)

## 13. Still open (no source in the 30-day window)
Do not write rules for these from memory.
- Upload preview and progress states (thumbnail, percent bar, cancel, retry of one file).
- A fixed voice latency target in milliseconds.
- Right-to-left layout and mixed-direction text in chat.
- Automatic language detection as a product feature (only "do not rely on it" is backed).
- Model, beta and other status badges in the UI.
- Video and audio file input.

## Do / Don't
DO
- Check size, page count, image count and type in the app before sending. Keep limits per provider in config.
- Tell the user what was not read: other sheets, charts in a DOCX, text past a cut-off, attachments past a cap.
- Convert DOCX with pictures to PDF. Split big or dense PDFs. Rotate scans upright and avoid blurry pages.
- Put files and images before the question. Label images "Image 1:", "Image 2:".
- Look files up on the server from the signed-in user. One workspace per tenant. Set an expiry and delete on request.
- In voice: version every correction, keep task state in the app, check playback before marking a disclosure delivered, keep typed input working.
- Close idle voice sessions and offer "Resume conversation".
- State the reply language in the system prompt. Run evals and judges per language and report per language.
DON'T
- Don't trust a file limit from memory or an old page.
- Don't accept a `file_id` from the browser.
- Don't assume a spreadsheet was read in full, or that a DOCX chart was seen.
- Don't rely on a prompt alone to stop speech or to say exact disclosure words.
- Don't treat a quiet transcript as silence, or mute as "session stopped".
- Don't report "cancelled" or "booked" in speech before the backend confirms it.
- Don't send low-resource languages to the smallest model untested.
- Don't use a vision model's answer to label media as AI-made or not AI-made.
