
import { FileText } from "lucide-react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../../../context/AppContext";

const DocumentOverview = () => {
  const navigate = useNavigate();

  const { documents } = useContext(AppContext);

  const documentList = Array.isArray(documents) ? documents : [];

  const empty = (
    <div className="w-full max-w-full mx-auto mt-5">
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#0B121D] px-6 py-12 text-center">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 bg-[#13AEA8]/10 blur-3xl rounded-full"></div>

        <div className="relative flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-[#123337] border border-[#1B5555] flex items-center justify-center mb-5 shadow-[0_0_35px_rgba(19,174,168,0.12)]">
            <FileText size={30} className="text-[#13AEA8]" />
          </div>

          <h1 className="text-xl font-semibold text-white">
            No Documents Yet
          </h1>

          <p className="text-zinc-500 text-sm mt-2">
            Your uploaded documents will appear here.
          </p>
        </div>
      </div>
    </div>
  );

  const getDocumentStyle = (type) => {
    switch (type?.toLowerCase()) {
      case "receipt":
        return {
          icon: "text-[#09e6f6] bg-[#052734f0]",
          badge: "border-[#014c52]",
        };

      case "invoice":
        return {
          icon: "text-[#6c09f6] bg-[#181238f0]",
          badge: "border-[#2d037b]",
        };

      case "warranty":
        return {
          icon: "text-[#0980f6] bg-[#122338f0]",
          badge: "border-[#02256c]",
        };

      default:
        return {
          icon: "text-zinc-400 bg-zinc-800",
          badge: "border-zinc-700",
        };
    }
  };

  return (
    <div className="bg-[#0B121D] border border-zinc-800 rounded-xl p-4">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
        <h2 className="text-white text-lg font-semibold">
          Documents Overview
        </h2>

        <button
          className="text-zinc-300 text-sm border border-zinc-800 rounded-lg px-3 py-1.5 hover:text-[#09e6f6] hover:border-[#09e6f67c] transition-all cursor-pointer"
          onClick={() => navigate("/individual/documents")}
        >
          View all
        </button>
      </div>

      {documentList.length === 0 ? (
        empty
      ) : (
        <>
          <div className="flex justify-between items-center pt-3 pb-2">
            <span className="text-zinc-400 text-sm">
              Total Documents
            </span>

            <span className="text-white bg-[#151E2A] border border-zinc-800 rounded-lg px-3 py-1.5 text-sm font-medium">
              {documentList.length}
            </span>
          </div>

          <div>
            {documentList.slice(-4).reverse().map((value) => {
              const style = getDocumentStyle(value.documentType);

              return (
                <div
                  key={value._id}
                  className="flex items-center justify-between gap-3 py-3 border-b border-zinc-800 last:border-b-0"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div
                      className={`p-2 rounded-lg shrink-0 ${style.icon}`}
                    >
                      <FileText size={20} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-white text-sm font-medium truncate">
                        {value.documentName || "Untitled Document"}
                      </h3>

                      <p className="text-zinc-500 text-xs mt-0.5 truncate">
                        {value.productId?.productName || "No product linked"}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`rounded-lg px-2 py-1 border shrink-0 ${style.badge}`}
                  >
                    <span className="text-zinc-200 text-xs font-medium capitalize">
                      {value.documentType || "Document"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default DocumentOverview;
