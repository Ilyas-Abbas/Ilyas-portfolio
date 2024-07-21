import React from "react";

export default function Form() {
  return (
    <div className="">
      <label className="form-control w-full max-w-xs">
        <span>01. Your Name</span>
        <input
          type="text"
          placeholder="Type here"
          className="input input-ghost w-full max-w-xs"
        />
      </label>

      <label className="form-control w-full max-w-xs">
        <div className="label">
          <span className="label-text">Prénom du participant</span>
        </div>
        <input
          type="text"
          placeholder="Prénom"
          className="input input-ghost w-full max-w-xs"
        />
      </label>
      <label className="form-control w-full max-w-xs">
        <div className="label">
          <span className="label-text">Prénom du participant</span>
        </div>
        <input
          type="text"
          placeholder="Prénom"
          className="input input-ghost w-full max-w-xs"
        />
      </label>
      <input
        type="text"
        placeholder="Type here"
        className="input input-ghost w-full max-w-xs"
      />

      <label className="form-control w-full max-w-xs">
        <div className="label">
          <span className="label-text">Prénom du participant</span>
        </div>
        <input
          type="text"
          placeholder="Prénom"
          className="input input-ghost w-full max-w-xs"
        />
      </label>
      <label className="form-control w-full max-w-xs">
        <div className="label">
          <span className="label-text">Prénom du participant</span>
        </div>
        <input
          type="text"
          placeholder="Prénom"
          className="input input-ghost w-full max-w-xs"
        />
      </label>
      <button className="btn btn-primary">SEND MESSAGE</button>
    </div>
  );
}
