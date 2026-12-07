import { useState } from 'react';

function FeedbackForm({ onAddSubmission }) {
    const [form, setForm] = useState({
        name: '',
        rating: '',
        comment: '',
    });
    const [errors, setErrors] = useState({
        name: '',
        rating: '',
        comment: '',
});

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.name || !form.rating || !form.comment) {
      setErrors({
        name: !form.name ? 'Name is required' : '',
        rating: !form.rating ? 'Rating is required' : '',
        comment: !form.comment ? 'Comment is required' : '',
      });
      return;
    }
    const numericRating = Number(form.rating);
    if (numericRating < 1 || numericRating > 5) {
        setErrors(prevErrors => ({
            ...prevErrors,
            rating: 'Rating must be between 1 and 5',
        }));
        return;
    }
    console.log('Envoy feedback submitted!', form);
   onAddSubmission(form);

    setForm({
        name: '',
        rating: '',
        comment: '',
    });
    
    setErrors({
        name: '',
        rating: '',
        comment: '',
    });
}

  return (
    <form onSubmit={handleSubmit}>
    <div>
      <label htmlFor="envoy-name">Envoy name</label>
      <input
      id="envoy-name"
      type="text"
      value={form.name}
      onChange={(e) =>
        setForm(prevForm => ({
            ...prevForm,
            name: e.target.value,
        }))
    }
      />
      {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}
        <label htmlFor="envoy-rating">Envoy rating</label>
        <input
        id="envoy-rating"
        type="number"
        value={form.rating}
        onChange={(e) =>
            setForm(prevForm => ({
                ...prevForm,
                rating: e.target.value,
            }))
        }
        />
        {errors.rating && <p style={{ color: 'red' }}>{errors.rating}</p>}
        <label htmlFor="envoy-comment">Envoy comment</label>
        <textarea
        id="envoy-comment"
        value={form.comment}
        onChange={(e) =>
            setForm(prevForm => ({
                ...prevForm,
                comment: e.target.value,
            }))
        }
        />
        {errors.comment && <p style={{ color: 'red' }}>{errors.comment}</p>}
      <p>Current envoy: {form.name || '???'}</p>
      <p>Current rating: {form.rating || '???'}</p>
      <p>Current comment: {form.comment || '???'}</p>
    </div>
    <button type="submit">Submit envoy report</button>
    </form>
  );
}

export default FeedbackForm;