// validation des dates
export const isDateValid= (date: string ): boolean=> {
    const selectedDate = new Date(date);
    const today = new Date();
    today. setHours(0, 0, 0, 0);
    return selectedDate >= today;
};

// validation de la periode
export const isDaterangeValid= (startDate: string , returnDate: string ): boolean => {
    const start =new Date (startDate);
    const return_ = new Date (returnDate);
    return return_ > start;

}

// Message d'erreur
export const errorMessage = {
    required: 'Ce champ est obligatoire',
    invalidDate: 'La date doit etre postérieure à aujourd\'hui',
    invalidDateRange: 'La date de retour doit être postérieure à la date de depart',
    invalidTravelers: 'Le nombre de voyageurs doit être entre 1 et 6',
    destination : 'Veuillez sélectionner une destination',
    roomType: 'Veuillez sélectionner un type de chambre',
    specialRequests: 'Les demandes spéciales ne peuvent pas dépasser 500 caractères',
    
}