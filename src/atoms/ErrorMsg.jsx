export default function ErrorMsg({ mensaje }) {
  return (
    <div role="alert"
         className="bg-red-900/30 border border-red-700 rounded-xl p-4
                    text-red-300 text-sm flex items-center gap-2">
      <span aria-hidden="true">⚠️</span>
      {mensaje}
    </div>
  )
}