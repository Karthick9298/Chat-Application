import React from "react";

function UserProfilePopup({ user, onClose }) {
    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30 backdrop-blur-sm animate-fade-in">
            <div
                className="relative bg-white/80 rounded-3xl shadow-2xl p-10 min-w-[350px] max-w-sm border border-blue-200"
                style={{
                    boxShadow: "0 12px 40px 0 rgba(31, 38, 135, 0.22)",
                    background: "rgba(255,255,255,0.85)",
                }}
            >
                {/* Close button */}
                <button
                    className="absolute top-4 right-4 text-blue-500 hover:text-blue-700 text-2xl font-bold"
                    onClick={onClose}
                    aria-label="Close"
                >
                    ×
                </button>
                <div className="flex flex-col items-center mb-8">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-5xl font-extrabold shadow-2xl mb-4 border-4 border-white">
                        {user?.username?.[0]?.toUpperCase() || "👤"}
                    </div>
                    <div className="text-center">
                        <div className="font-extrabold text-blue-700 text-2xl mb-1">{user.username}</div>
                        <div className="text-gray-500 text-base">{user.email}</div>
                    </div>
                </div>
                <div className="mb-4 flex items-center">
                    <span className="font-semibold text-blue-500 w-24">Phone:</span>
                    <span className="ml-2 text-gray-700">{user.phoneNo || <span className="italic text-gray-400">Not set</span>}</span>
                </div>
                <div className="mb-8 flex items-center">
                    <span className="font-semibold text-blue-500 w-24">Bio:</span>
                    <span className="ml-2 text-gray-700">{user.bio || <span className="italic text-gray-400">No bio</span>}</span>
                </div>
                <button
                    className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-bold shadow-lg hover:from-blue-600 hover:to-purple-600 transition text-lg tracking-wide"
                    onClick={onClose}
                >
                    Close
                </button>
            </div>
        </div>
    );
}

export default UserProfilePopup;

// import React from "react";
// import { X, User, Mail, Calendar, Settings } from "lucide-react";

// function UserProfilePopup({ user, onClose }) {
//     return (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
//             <div className="bg-header-dark/95 backdrop-blur-md border border-header-text/20 rounded-2xl shadow-glass p-6 w-96 max-w-[90vw] animate-in zoom-in-95 duration-200">
//                 {/* Header */}
//                 <div className="flex items-center justify-between mb-6">
//                     <h2 className="text-xl font-bold text-header-text">Profile</h2>
//                     <button
//                         onClick={onClose}
//                         className="w-8 h-8 rounded-lg bg-header-text/10 hover:bg-header-text/20 flex items-center justify-center transition-colors"
//                     >
//                         <X className="w-4 h-4 text-header-text" />
//                     </button>
//                 </div>
                
//                 {/* Avatar Section */}
//                 <div className="flex flex-col items-center mb-6">
//                     <div className="w-20 h-20 rounded-xl bg-gradient-accent shadow-avatar flex items-center justify-center mb-3">
//                         {user?.avatar ? (
//                             <img 
//                                 src={user.avatar} 
//                                 alt="Profile" 
//                                 className="w-full h-full object-cover rounded-xl"
//                             />
//                         ) : (
//                             <span className="text-3xl text-header-text font-bold">
//                                 {user?.username?.[0]?.toUpperCase() || <User className="w-8 h-8" />}
//                             </span>
//                         )}
//                     </div>
//                     <h3 className="text-lg font-semibold text-header-text">
//                         {user?.username || "User"}
//                     </h3>
//                     <p className="text-header-text-muted text-sm">Online</p>
//                 </div>
                
//                 {/* Profile Info */}
//                 <div className="space-y-4">
//                     <div className="flex items-center gap-3 p-3 rounded-xl bg-header-text/5 border border-header-text/10">
//                         <Mail className="w-5 h-5 text-header-accent" />
//                         <div>
//                             <p className="text-header-text-muted text-sm">Email</p>
//                             <p className="text-header-text">{user?.email || "Not provided"}</p>
//                         </div>
//                     </div>
                    
//                     <div className="flex items-center gap-3 p-3 rounded-xl bg-header-text/5 border border-header-text/10">
//                         <Calendar className="w-5 h-5 text-header-accent" />
//                         <div>
//                             <p className="text-header-text-muted text-sm">Joined</p>
//                             <p className="text-header-text">{user?.joinDate || "Recently"}</p>
//                         </div>
//                     </div>
//                 </div>
                
//                 {/* Actions */}
//                 <div className="mt-6 flex gap-3">
//                     <button className="flex-1 flex items-center justify-center gap-2 bg-gradient-accent hover:bg-header-accent-hover text-header-text py-3 rounded-xl font-medium transition-colors">
//                         <Settings className="w-4 h-4" />
//                         Edit Profile
//                     </button>
//                     <button 
//                         onClick={onClose}
//                         className="px-6 py-3 bg-header-text/10 hover:bg-header-text/20 text-header-text rounded-xl font-medium transition-colors"
//                     >
//                         Close
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default UserProfilePopup;