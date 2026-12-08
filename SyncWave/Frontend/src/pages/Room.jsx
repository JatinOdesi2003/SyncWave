import React from 'react'
import { useLocation ,useParams} from 'react-router'

function Room() {

    const {roomId}=useParams()
    let location = useLocation()

    const generatedCode = location.state?.roomCode || roomId;
    const isCreator = Boolean(location.state?.isCreator);
    
  return (
    <div className="min-h-screen bg-[#09090B] p-6 text-zinc-100">
      <p className="font-mono text-sm text-indigo-400">
        Room Code: {generatedCode}
      </p>
      <p className="mt-1 text-xs text-zinc-400">
        Role: {isCreator ? 'Host / Creator' : 'Participant'}
      </p>
    </div>
  )
}

export default Room