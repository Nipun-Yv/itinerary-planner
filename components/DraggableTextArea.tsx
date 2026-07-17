import { Send, Sparkles } from "lucide-react";
import { useState } from "react";
import axios from "axios";

const DraggableTextarea = ({
  setActiveTabs,
}: {
  setActiveTabs: (categories: string[]) => void;
}) => {
  const [text, setText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitDescription = async () => {
    if (!text.trim()) return;
    setIsSubmitting(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      const {
        data: { category_list },
      } = await axios.post(`${apiUrl}/get-recommendations`, { description: text });
      setActiveTabs(
        category_list.map((element: { category_type: string }) =>
          element.category_type.toLowerCase()
        )
      );
    } catch (error: any) {
      console.log(error.message);
      setText("Unable to process your query at the moment");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="surface mb-6 grid overflow-hidden lg:grid-cols-[minmax(0,1fr)_minmax(18rem,1.2fr)_auto] lg:items-stretch">
      <div className="border-b border-[#dddddd] px-5 py-4">
        <div className="mb-3 flex items-center">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#f7f7f7] text-[#222222]">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
        <p className="font-semibold text-[#222222]">Tell us what you like</p>
        <p className="mt-1 text-sm leading-5 text-[#6a6a6a]">
          Share your budget and interests to match activity categories.
        </p>
      </div>
      <textarea
        className="h-32 w-full resize-none border-0 border-b border-[#dddddd] bg-white px-5 py-4 text-sm text-[#222222] outline-none placeholder:text-[#6a6a6a] focus:ring-0 lg:h-auto lg:border-b-0 lg:border-l"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="For example: local food, photography, and a relaxed pace."
        aria-label="Trip preferences"
      />
      <div className="flex items-center p-3 lg:border-l lg:border-[#dddddd]">
        <button
          type="button"
          className="primary-button flex w-full items-center justify-center gap-2"
          onClick={submitDescription}
          disabled={isSubmitting || !text.trim()}
        >
          {isSubmitting ? "Finding matches..." : "Match activities"}
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};

export default DraggableTextarea;
