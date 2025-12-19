import React from "react";

interface LoadingOverlayProps {
    message?: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({
    message = "Processing...",
}) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="flex flex-col items-center gap-4 bg-white dark:bg-gray-800 p-8 rounded-lg shadow-2xl">
                {/* Spinner */}
                <div className="relative w-16 h-16">
                    <div className="absolute inset-0 border-4 border-gray-200 dark:border-gray-700 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-[#E74238] border-t-transparent rounded-full animate-spin"></div>
                </div>

                {/* Message */}
                <p className="text-lg font-medium text-gray-800 dark:text-gray-200 montserrat-regular">
                    {message}
                </p>
            </div>
        </div>
    );
};
